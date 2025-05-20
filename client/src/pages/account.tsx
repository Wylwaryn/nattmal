import { useEffect, useState } from "react";
import { authFetch } from "../utils/authFetch";

const Account = () => {
  const [user, setUser] = useState<{
    username: string;
    email: string;
    category: string;
  } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmInput, setConfirmInput] = useState("");
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await authFetch("/api/me/");
        if (!res.ok) throw new Error("Échec du chargement du profil");
        const data = await res.json();
        setUser({
          username: data.username,
          email: data.email,
          category: data.category,
        });
      } catch (err) {
        if (err instanceof Error) {
          alert(err.message);
        } else {
          alert("Erreur inconnue");
        }
        setUser(null);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    alert("Déconnecté !");
    setUser(null);
  };

  const handleDelete = async () => {
    if (!user) return;
    if (confirmInput !== user.username) {
      alert("Le champ ne correspond pas à votre nom d'utilisateur");
      return;
    }
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    try {
      const res = await fetch("/api/delete-account/", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Erreur lors de la suppression");

      alert("Compte supprimé");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      setUser(null);

      setTimeout(() => {
        window.location.href = "/";
      }, 1500); // redirection après 1.5s
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("Erreur inconnue");
      }
    }
  };

  if (!user) {
    return <p className="text-center text-bleu-nuit">Chargement...</p>;
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12 font-serif text-bleu-nuit bg-parchemin-ancien border-section-left space-y-8">
      <h1 className="text-3xl font-title text-center text-brun-chene mb-6">
        Mon compte
      </h1>

      <div className="space-y-2 text-left">
        <p>
          <span className="font-semibold">Nom :</span> {user.username}
        </p>
        <p>
          <span className="font-semibold">Email :</span> {user.email}
        </p>
        <p className="font-semibold">Rôle :</p>
        <select
          value={user.category}
          onChange={async (e) => {
            const newCategory = e.target.value;
            const token = localStorage.getItem("accessToken");
            try {
              const res = await fetch("/api/update-category/", {
                method: "PATCH",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ category: newCategory }),
              });
              if (!res.ok) throw new Error("Erreur lors de la mise à jour");
              alert("Catégorie mise à jour !");
              setUser((prev) => prev && { ...prev, category: newCategory });
            } catch (err: unknown) {
              if (err instanceof Error) {
                alert(err.message);
              } else {
                alert("Erreur inconnue");
              }
            }
          }}
          className="w-full px-4 py-2 rounded-lg border border-gris-granit"
        >
          <option value="user">Visiteur</option>
          <option value="volunteer">Bénévole</option>
          <option value="artist">Artiste</option>
          <option value="partner">Partenaire</option>
        </select>
      </div>

      <div className="flex flex-col gap-4 mt-6">
        <button
          onClick={handleLogout}
          className="bg-bleu-ciel text-white font-semibold py-2 px-4 rounded-lg hover:bg-bleu-ciel/80 transition"
        >
          Se déconnecter
        </button>

        {!confirmDelete && (
          <button
            onClick={() => setConfirmDelete(true)}
            className="bg-rouge-ambre text-white font-semibold py-2 px-4 rounded-lg hover:bg-rouge-ambre/90 transition"
          >
            Supprimer mon compte
          </button>
        )}

        {confirmDelete && (
          <div className="space-y-2">
            <p className="text-sm text-red-700">
              Tape ton nom d'utilisateur <strong>{user.username}</strong> pour
              confirmer :
            </p>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-rouge-ambre"
              value={confirmInput}
              onChange={(e) => setConfirmInput(e.target.value)}
              placeholder="Nom d'utilisateur"
            />
            <button
              onClick={handleDelete}
              className="w-full bg-rouge-ambre text-white font-semibold py-2 px-4 rounded-lg hover:bg-rouge-ambre/90 transition"
            >
              Confirmer la suppression
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Account;
