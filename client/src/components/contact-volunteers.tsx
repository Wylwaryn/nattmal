const ContactVolunteer = () => {
  return (
    <form className="space-y-6 text-left max-w-xl mx-auto">
      {/* Message d’introduction */}
      <p className="italic text-gris-granit mb-4">
        Vous souhaitez participer au festival en tant que bénévole ? Remplissez ce formulaire et nous vous recontacterons rapidement.
      </p>

      {/* Champ : Nom complet */}
      <div>
        <label className="block font-semibold mb-1">Nom complet</label>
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

      {/* Champ : Téléphone (optionnel) */}
      <div>
        <label className="block font-semibold mb-1">Téléphone (optionnel)</label>
        <input
          type="tel"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
        />
      </div>

      {/* Champ : Motivation */}
      <div>
        <label className="block font-semibold mb-1">Motivation</label>
        <textarea
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          rows={5}
          placeholder="Pourquoi souhaitez-vous nous aider ?"
          required
        ></textarea>
      </div>

      {/* Bouton de soumission (pas encore fonctionnel) */}
      {/* 
        Le formulaire est en place visuellement, mais aucun traitement JS ni appel backend n’est encore connecté.
        Dans un futur développement, ce bouton pourrait envoyer une requête vers une route Django (POST) avec SMTP configuré.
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

export default ContactVolunteer;
