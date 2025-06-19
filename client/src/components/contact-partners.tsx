import { useState } from "react";
import { sendForm } from "../utils/sendForm";

const ContactPartner = () => {
  const [structure, setStructure] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [objet, setObjet] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      type: "partenaire",
      structure,
      nom_contact: contact,
      adresse_email: email,
      objet,
    };

    const response = await sendForm(data);
    alert(response.message);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left max-w-xl mx-auto">
      <p className="italic text-gris-granit mb-4">
        Vous représentez une structure, une entreprise ou une organisation et souhaitez devenir partenaire du festival ? Contactez-nous ici.
      </p>

      <div>
        <label className="block font-semibold mb-1">Nom de la structure</label>
        <input
          type="text"
          value={structure}
          onChange={(e) => setStructure(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Nom du contact</label>
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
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
        <label className="block font-semibold mb-1">Objet de la demande</label>
        <textarea
          value={objet}
          onChange={(e) => setObjet(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          rows={5}
          placeholder="Sponsorisation, présence sur site, etc."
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

export default ContactPartner;
