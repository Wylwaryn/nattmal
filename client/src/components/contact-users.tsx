const ContactUsager = () => {
  return (
    <form className="space-y-6 text-left max-w-xl mx-auto">
      {/* Message introductif */}
      <p className="italic text-gris-granit mb-4">
        Une question, une remarque, un souci ? Utilisez ce formulaire pour nous écrire.
      </p>

      {/* Champ : Nom */}
      <div>
        <label className="block font-semibold mb-1">Nom</label>
        <input
          type="text"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      {/* Champ : Adresse email */}
      <div>
        <label className="block font-semibold mb-1">Adresse email</label>
        <input
          type="email"
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          required
        />
      </div>

      {/* Champ : Message de l’utilisateur */}
      <div>
        <label className="block font-semibold mb-1">Votre message</label>
        <textarea
          className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:outline-none focus:ring-2 focus:ring-cuivre-dore"
          rows={5}
          placeholder="Écrivez ici votre demande"
          required
        ></textarea>
      </div>

      {/* 
        Bouton de soumission (non fonctionnel actuellement)
        Prévu pour un futur traitement backend avec envoi par email via SMTP (voir `submit_contact_form`)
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

export default ContactUsager;
