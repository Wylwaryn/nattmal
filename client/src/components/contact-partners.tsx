const ContactPartenaire = () => {
  return (
    <form className="space-y-6 text-left max-w-xl mx-auto">
      {/* Message d’introduction */}
      <p className="italic text-gris-granit mb-4">
        Vous représentez une structure, une entreprise ou une organisation et souhaitez devenir partenaire du festival ? Contactez-nous ici.
      </p>

      {/* Champ : Nom de la structure */}
      <div>
        <label className="block font-semibold mb-1">Nom de la structure</label>
        <input
          type="text"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      {/* Champ : Nom du contact */}
      <div>
        <label className="block font-semibold mb-1">Nom du contact</label>
        <input
          type="text"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      {/* Champ : Email */}
      <div>
        <label className="block font-semibold mb-1">Email</label>
        <input
          type="email"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      {/* Champ : Objet de la demande */}
      <div>
        <label className="block font-semibold mb-1">Objet de la demande</label>
        <textarea
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          rows={5}
          placeholder="Sponsorisation, présence sur site, etc."
          required
        ></textarea>
      </div>

      {/* 
        Bouton de soumission (actuellement non connecté à un backend)
        À relier plus tard à un endpoint Django pour traitement de la demande
      */}
      <button
        type="submit"
        className="bg-cuivre-dore text-white font-semibold px-6 py-3 rounded-lg hover:bg-cuivre-dore/90 transition"
      >
        Envoyer
      </button>
    </form>
  );
};

export default ContactPartenaire;
