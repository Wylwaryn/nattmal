import { useState } from "react";
import { sendForm } from "../utils/sendForm";

const ContactVolunteer = () => {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [motivation, setMotivation] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      type: "benevole",
      nom_complet: nom,
      email,
      telephone: tel,
      motivation,
    };

    const response = await sendForm(data);
    alert(response.message);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left max-w-xl mx-auto">
      <p className="italic text-gris-granit mb-4">
        Vous souhaitez participer au festival en tant que bénévole ? Remplissez ce formulaire et nous vous recontacterons rapidement.
      </p>

      <div>
        <label className="block font-semibold mb-1">Nom complet</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Téléphone (optionnel)</label>
        <input
          type="tel"
          value={tel}
          onChange={(e) => setTel(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Motivation</label>
        <textarea
          value={motivation}
          onChange={(e) => setMotivation(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          rows={5}
          placeholder="Pourquoi souhaitez-vous nous aider ?"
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

export default ContactVolunteer;
