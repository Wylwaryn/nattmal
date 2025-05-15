const Account = () => {
  const fakeUser = {
    name: "Jean Ragnarsson",
    email: "jean.ragnarsson@valhalla.com"
  };

  const handleLogout = () => {
    alert("Déconnexion simulée");
    // Ici, tu peux faire un navigate("accueil") ou reset d’état plus tard
  };

  const handleDelete = () => {
    const confirmDelete = confirm("Es-tu sûr de vouloir supprimer ton compte ?");
    if (confirmDelete) {
      alert("Compte supprimé (simulation)");
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 font-serif text-bleu-nuit bg-parchemin-ancien border-section-left space-y-8">
      <h1 className="text-3xl font-title text-center text-brun-chene mb-6">
        Mon compte
      </h1>

      <div className="space-y-2 text-left">
        <p><span className="font-semibold">Nom :</span> {fakeUser.name}</p>
        <p><span className="font-semibold">Email :</span> {fakeUser.email}</p>
      </div>

      <div className="flex flex-col gap-4 mt-6">
        <button
          onClick={handleLogout}
          className="bg-bleu-ciel text-white font-semibold py-2 px-4 rounded-lg hover:bg-bleu-ciel/80 transition"
        >
          Se déconnecter
        </button>
        <button
          onClick={handleDelete}
          className="bg-rouge-ambre text-white font-semibold py-2 px-4 rounded-lg hover:bg-rouge-ambre/90 transition"
        >
          Supprimer mon compte
        </button>
      </div>
    </div>
  );
};

export default Account;
