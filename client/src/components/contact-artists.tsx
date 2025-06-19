import { useState } from "react";
import { sendForm } from "../utils/sendForm";

const ContactArtist = () => {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [lien, setLien] = useState("");
  const [proposition, setProposition] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      type: "artiste",
      nom,
      adresse_email: email,
      lien,
      proposition,
    };

    const response = await sendForm(data);
    alert(response.message);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left max-w-xl mx-auto">
      <p className="italic text-gris-granit mb-4">
        Vous êtes musicien·ne, performeur·se ou artisan·e et souhaitez participer au Náttmál Festival ? Présentez-nous votre proposition ici.
      </p>

      <div>
        <label className="block font-semibold mb-1">Nom / Nom de scène</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Email de contact</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Site / Réseaux sociaux</label>
        <input
          type="url"
          value={lien}
          onChange={(e) => setLien(e.target.value)}
          placeholder="Lien vers votre travail"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Votre proposition</label>
        <textarea
          value={proposition}
          onChange={(e) => setProposition(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          rows={5}
          placeholder="Concert, démonstration, atelier..."
          required
        />
      </div>

      <button
        type="submit"
        className="bg-cuivre-dore text-white font-semibold px-6 py-3 rounded-lg hover:bg-cuivre-dore/90 transition"
      >
        Envoyer
      </button>
    </form>
  );
};

export default ContactArtist;
