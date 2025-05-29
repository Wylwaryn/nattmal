const ContactArtiste = () => {
  return (
    <form className="space-y-6 text-left max-w-xl mx-auto">
      <p className="italic text-gris-granit mb-4">
        Vous êtes musicien·ne, performeur·se ou artisan·e et souhaitez participer au Náttmál Festival ? Présentez-nous votre proposition ici.
      </p>

      <div>
        <label className="block font-semibold mb-1">Nom / Nom de scène</label>
        <input
          type="text"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Email de contact</label>
        <input
          type="email"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Site / Réseaux sociaux</label>
        <input
          type="url"
          placeholder="Lien vers votre travail"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Votre proposition</label>
        <textarea
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          rows={5}
          placeholder="Concert, démonstration, atelier..."
          required
        ></textarea>
      </div>
      {/* Le formulaire est présent mais l'envoi est désactivé
      car le backend ne dispose pas d’un SMTP configuré.
      Voir la vue côté backend (submit_contact_form) pour la suite prévue. */}
      <button
        type="submit"
        className="bg-cuivre-dore text-white font-semibold px-6 py-3 rounded-lg hover:bg-cuivre-dore/90 transition"
      >
        Envoyer
      </button>
    </form>
  );
};

export default ContactArtiste;
