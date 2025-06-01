import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { api } from "../utils/api";

// Type d’un billet (pass)
interface Ticket {
  id: number;
  name: string;
  description: string;
  price: number;
  picture: string;
}

// Props : ticket sélectionné et fonction de retour
interface Props {
  ticket: Ticket;
  onBack: () => void;
}

// Jours du festival
const days = ["Jeudi", "Vendredi", "Samedi", "Dimanche"];

const PurchasePage = ({ ticket, onBack }: Props) => {
  const [dayCount, setDayCount] = useState(1); // Nombre de jours choisis
  const [selectedDays, setSelectedDays] = useState<string[]>([]); // Liste des jours choisis
  const [peopleCount, setPeopleCount] = useState(1); // Nombre de participants
  const [names, setNames] = useState<string[]>([""]); // Prénoms + noms
  const [email, setEmail] = useState(""); // Email de contact

  const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY); // Clé Stripe publique

  // Gère la sélection/désélection des jours
  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : prev.length < dayCount
        ? [...prev, day]
        : prev
    );
  };

  // Met à jour le nom d’un participant
  const handleNameChange = (index: number, value: string) => {
    const updated = [...names];
    updated[index] = value;
    setNames(updated);
  };

  // Gère le changement de nombre de participants
  const handlePeopleCount = (value: number) => {
    setPeopleCount(value);
    setNames(Array.from({ length: value }, (_, i) => names[i] || ""));
  };

  // Lance la redirection Stripe pour paiement
  const handlePayment = async () => {
    const stripe = await stripePromise;

    const total = ticket.price * peopleCount * (ticket.id === 1 ? dayCount : 1);

    const res = await fetch(api("create-checkout-session/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: ticket.name,
        price: total * 100, // en centimes
        quantity: 1,
        participants: names,
        days: ticket.id === 1 ? selectedDays : [],
        email,
      }),
    });

    const data = await res.json();
    await stripe?.redirectToCheckout({ sessionId: data.id });
  };

  // Préremplissage des données si utilisateur connecté
  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) return;

      try {
        const res = await fetch(api("me/"), {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error();

        const data = await res.json();
        if (data.username) {
          setNames((prev) => [data.username, ...prev.slice(1)]);
        }
        if (data.email) {
          setEmail(data.email);
        }
      } catch {
        console.log("Utilisateur non connecté ou erreur de chargement.");
      }
    };

    fetchUserData();
  }, []);

  return (
    <section className="py-12 bg-gris-granit text-white px-4">
      <div className="max-w-xl mx-auto bg-bleu-nuit rounded-xl p-6 shadow-lg">
        {/* Bouton retour */}
        <button
          onClick={onBack}
          className="text-sm text-cuivre hover:underline mb-4"
        >
          ← Retour à la billetterie
        </button>

        {/* Affichage du pass */}
        <div className="flex flex-col items-center">
          <img
            src={`/passes/${ticket.picture.split("/").pop()}`}
            alt={ticket.name}
            className="w-40 h-24 object-contain mb-4"
          />
          <h2 className="text-2xl font-title mb-2">{ticket.name}</h2>
          <p className="text-center text-sm mb-4">{ticket.description}</p>
          <p className="text-lg font-bold mb-6">{ticket.price} €</p>

          {/* Si c’est le billet JOURNÉE (id = 1), on sélectionne les jours */}
          {ticket.id === 1 && (
            <form className="w-full flex flex-col gap-6">
              {/* Choix du nombre de jours */}
              <div>
                <label className="block mb-2 font-semibold">
                  Combien de jours ?
                </label>
                <div className="flex gap-4">
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setDayCount(n);
                        setSelectedDays([]); // reset sélection
                      }}
                      className={`px-4 py-2 rounded ${
                        dayCount === n
                          ? "bg-cuivre text-white"
                          : "bg-white text-black"
                      }`}
                    >
                      {n} jour{n > 1 && "s"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sélection des jours précis */}
              <div>
                <label className="block mb-2 font-semibold">
                  Quel(s) jour(s) ?
                </label>
                <div className="flex flex-wrap gap-4">
                  {days.map((day) => (
                    <label key={day} className="cursor-pointer">
                      <input
                        type="checkbox"
                        className="mr-2 accent-cuivre"
                        checked={selectedDays.includes(day)}
                        onChange={() => toggleDay(day)}
                        disabled={
                          !selectedDays.includes(day) &&
                          selectedDays.length >= dayCount
                        }
                      />
                      {day}
                    </label>
                  ))}
                </div>
                <p className="text-sm mt-2 text-gray-300">
                  {selectedDays.length}/{dayCount} sélectionné(s)
                </p>
              </div>

              {/* Nombre de personnes */}
              <div>
                <label className="block mb-2 font-semibold">
                  Nombre de personnes
                </label>
                <input
                  type="number"
                  min={1}
                  value={peopleCount}
                  onChange={(e) => handlePeopleCount(parseInt(e.target.value))}
                  className="w-full p-2 rounded bg-white text-black"
                  required
                />
              </div>

              {/* Liste des noms des participants */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold">
                  Nom de chaque participant :
                </label>
                {Array.from({ length: peopleCount }).map((_, i) => (
                  <div key={i} className="flex flex-col lg:flex-row gap-2">
                    <input
                      type="text"
                      placeholder={`Prénom ${i + 1}`}
                      value={names[i]?.split(" ")[0] || ""}
                      onChange={(e) => {
                        const lastName = names[i]?.split(" ")[1] || "";
                        handleNameChange(
                          i,
                          `${e.target.value} ${lastName}`.trim()
                        );
                      }}
                      className="flex-1 p-2 rounded bg-white text-black"
                      required
                    />
                    <input
                      type="text"
                      placeholder={`Nom ${i + 1}`}
                      value={names[i]?.split(" ")[1] || ""}
                      onChange={(e) => {
                        const firstName = names[i]?.split(" ")[0] || "";
                        handleNameChange(
                          i,
                          `${firstName} ${e.target.value}`.trim()
                        );
                      }}
                      className="flex-1 p-2 rounded bg-white text-black"
                      required
                    />
                  </div>
                ))}
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 font-semibold">
                  Email de contact
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 rounded bg-white text-black"
                  required
                />
              </div>

              {/* Total */}
              <p className="text-right text-lg font-bold text-cuivre">
                Total : {ticket.price * dayCount * peopleCount} €
              </p>

              <button
                type="button"
                onClick={handlePayment}
                className="buttons-buy flex self-center text-bleu-nuit font-bold py-2 px-4 rounded mt-4"
              >
                Payer
              </button>
            </form>
          )}

          {/* Autres types de billets (week-end, soirée) sans sélection de jours */}
          {(ticket.id === 2 || ticket.id === 3) && (
            <form className="w-full flex flex-col gap-6">
              <div>
                <label className="block mb-2 font-semibold">
                  Nombre de personnes
                </label>
                <input
                  type="number"
                  min={1}
                  value={peopleCount}
                  onChange={(e) => handlePeopleCount(parseInt(e.target.value))}
                  className="w-full p-2 rounded bg-white text-black"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-semibold">
                  Nom de chaque participant :
                </label>
                {Array.from({ length: peopleCount }).map((_, i) => (
                  <div key={i} className="flex flex-col lg:flex-row gap-2">
                    <input
                      type="text"
                      placeholder={`Prénom ${i + 1}`}
                      value={names[i]?.split(" ")[0] || ""}
                      onChange={(e) => {
                        const lastName = names[i]?.split(" ")[1] || "";
                        handleNameChange(
                          i,
                          `${e.target.value} ${lastName}`.trim()
                        );
                      }}
                      className="flex-1 p-2 rounded bg-white text-black"
                      required
                    />
                    <input
                      type="text"
                      placeholder={`Nom ${i + 1}`}
                      value={names[i]?.split(" ")[1] || ""}
                      onChange={(e) => {
                        const firstName = names[i]?.split(" ")[0] || "";
                        handleNameChange(
                          i,
                          `${firstName} ${e.target.value}`.trim()
                        );
                      }}
                      className="flex-1 p-2 rounded bg-white text-black"
                      required
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  Email de contact
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 rounded bg-white text-black"
                  required
                />
              </div>

              <p className="text-right text-lg font-bold text-cuivre">
                Total : {ticket.price * peopleCount} €
              </p>

              <button
                type="button"
                onClick={handlePayment}
                className="buttons-buy flex self-center text-white font-bold py-2 px-4 rounded mt-4"
              >
                Payer
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default PurchasePage;
