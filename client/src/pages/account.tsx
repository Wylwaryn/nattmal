import { useEffect, useState } from "react";
import { authFetch } from "../utils/authFetch";
import MyTickets from "../components/myTicket";
import { api } from "../utils/api";

// Vérification de la robustesse d’un mot de passe
function checkPasswordStrength(password: string): string[] {
  const errors = [];
  if (password.length < 8) errors.push("au moins 8 caractères");
  if (!/[A-Z]/.test(password)) errors.push("une majuscule");
  if (!/[a-z]/.test(password)) errors.push("une minuscule");
  if (!/[0-9]/.test(password)) errors.push("un chiffre");
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push("un caractère spécial");
  return errors;
}

const Account = () => {
  // État utilisateur chargé depuis l'API
  const [user, setUser] = useState<{
    username: string;
    email: string;
    category: string;
  } | null>(null);

  // Suppression de compte : confirmation
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmInput, setConfirmInput] = useState("");

  // Édition de profil
  const [editedUsername, setEditedUsername] = useState("");
  const [editedEmail, setEditedEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Chargement initial du profil utilisateur
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await authFetch(api("me/"));
        if (!res.ok) throw new Error("Échec du chargement du profil");
        const data = await res.json();
        setUser({
          username: data.username,
          email: data.email,
          category: data.category,
        });
        setEditedUsername(data.username);
        setEditedEmail(data.email);
      } catch (err) {
        alert(err instanceof Error ? err.message : "Erreur inconnue");
        setUser(null);
      }
    };
    fetchProfile();
  }, []);

  // Déconnexion : suppression des tokens
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    alert("Déconnecté !");
    setUser(null);
  };

  // Suppression de compte avec confirmation (nom d'utilisateur)
  const handleDelete = async () => {
    if (!user || confirmInput !== user.username) {
      alert("Le champ ne correspond pas à votre nom d'utilisateur");
      return;
    }
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    try {
      const res = await fetch(api("delete-account/"), {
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
      }, 1500);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  // Mise à jour du nom d'utilisateur
  const handleUsernameUpdate = async () => {
    const token = localStorage.getItem("accessToken");
    try {
      const res = await fetch(api("update-username/"), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username: editedUsername }),
      });
      if (!res.ok) throw new Error("Erreur lors de la mise à jour du pseudo");
      alert("Nom d'utilisateur mis à jour !");
      setUser((prev) => prev && { ...prev, username: editedUsername });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };
  const handleEmailUpdate = async () => {
    const token = localStorage.getItem("accessToken");
    try {
      const res = await fetch(api("update-email/"), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: editedEmail }),
      });
      if (!res.ok) throw new Error("Erreur lors de la mise à jour du pseudo");
      alert("Nom d'utilisateur mis à jour !");
      setUser((prev) => prev && { ...prev, email: editedEmail });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  // Mise à jour du mot de passe avec validation
  const handlePasswordUpdate = async () => {
    if (newPassword !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }

    const errors = checkPasswordStrength(newPassword);
    if (errors.length > 0) {
      alert("Le mot de passe doit contenir :\n- " + errors.join("\n- "));
      return;
    }

    const token = localStorage.getItem("accessToken");
    try {
      const res = await fetch(api("change-password/"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          old_password: currentPassword,
          new_password: newPassword,
        }),
      });
      if (!res.ok) throw new Error("Erreur lors de la mise à jour du mot de passe");
      alert("Mot de passe mis à jour !");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur inconnue");
    }
  };

  if (!user) return <p className="text-center text-bleu-nuit">Chargement...</p>;

  return (
    <div className="max-w-md mx-auto px-4 py-12 font-serif text-bleu-nuit bg-parchemin-ancien border-section-left space-y-8">
      <h1 className="text-3xl font-title text-center text-brun-chene mb-6">
        Mon compte
      </h1>

      {/* Nom d'utilisateur modifiable */}
      <div className="space-y-4 text-left">
        <label className="block">
          <span className="font-semibold">Nom d'utilisateur :</span>
          <input
            type="text"
            className="w-full px-4 py-2 rounded-lg border border-gris-granit mt-1"
            value={editedUsername}
            onChange={(e) => setEditedUsername(e.target.value)}
          />
          <button
            onClick={handleUsernameUpdate}
            className="mt-2 bg-bleu-ciel text-white py-2 px-4 rounded-lg hover:bg-bleu-ciel/80 transition"
          >
            Enregistrer
          </button>
        </label>

        <p>
          <label className="block">
            <span className="font-semibold">Email :</span> 
            <input
            type="text"
            className="w-full px-4 py-2 rounded-lg border border-gris-granit mt-1"
            value={editedEmail}
            onChange={(e) => setEditedEmail(e.target.value)}
          />
          <button
            onClick={handleEmailUpdate}
            className="mt-2 bg-bleu-ciel text-white py-2 px-4 rounded-lg hover:bg-bleu-ciel/80 transition"
          >
            Enregistrer
          </button>
          </label>
        </p>

        {/* Liste des billets associés à l’utilisateur */}
        <MyTickets />

        {/* Bloc changement de mot de passe */}
        <label className="block">
          <span className="font-semibold">Changer de mot de passe :</span>
          <input
            type="password"
            placeholder="Mot de passe actuel"
            className="w-full px-4 py-2 rounded-lg border border-gris-granit mt-1"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Nouveau mot de passe"
            className="w-full px-4 py-2 rounded-lg border border-gris-granit mt-2"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirmer le nouveau mot de passe"
            className="w-full px-4 py-2 rounded-lg border border-gris-granit mt-2"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <p className="text-xs text-gris-granit mt-1">
            Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.
          </p>
          <button
            onClick={handlePasswordUpdate}
            className="mt-2 bg-bleu-ciel text-white py-2 px-4 rounded-lg hover:bg-bleu-ciel/80 transition"
          >
            Modifier le mot de passe
          </button>
        </label>

        {/* Sélecteur de rôle (modifiable uniquement depuis l'espace utilisateur) */}
        <p className="font-semibold">Rôle :</p>
        <select
          value={user.category}
          onChange={async (e) => {
            const newCategory = e.target.value;
            const token = localStorage.getItem("accessToken");
            try {
              const res = await fetch(api("update-category/"), {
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
              alert(err instanceof Error ? err.message : "Erreur inconnue");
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

      {/* Déconnexion et suppression de compte */}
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
              Tape ton nom d'utilisateur <strong>{user.username}</strong> pour confirmer :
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
