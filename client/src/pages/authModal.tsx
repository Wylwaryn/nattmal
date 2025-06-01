import { useState, useEffect } from "react";
import { useSession } from "../hook/useSession";
import { api } from "../utils/api";

type Props = {
  section: "login" | "signup";
  onClose: () => void;
};

const AuthModal = ({ section, onClose }: Props) => {
  const [current, setCurrent] = useState<"login" | "signup">(section);
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmSignupPassword, setConfirmSignupPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const { setUser } = useSession();

  // Permet de synchroniser l’onglet actif avec la valeur du prop `section`
  useEffect(() => {
    setCurrent(section);
  }, [section]);

  // Connexion utilisateur
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const identify = (form.elements.namedItem("identify") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      const res = await fetch(api("login/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identify, password }),
      });

      if (!res.ok) throw new Error("Échec de la connexion");

      const data = await res.json();
      localStorage.setItem("accessToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);

      // Récupération du profil utilisateur une fois connecté
      const resProfile = await fetch(api("me/"), {
        headers: { Authorization: `Bearer ${data.access}` },
      });
      if (!resProfile.ok) throw new Error("Erreur lors du chargement du profil");

      const profile = await resProfile.json();
      setUser(profile);

      setSuccessMessage(`Bon retour ${profile.username}`);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err: unknown) {
      if (err instanceof Error) alert(err.message);
      else alert("Erreur inconnue");
    }
  };

  // Vérification des critères de sécurité du mot de passe
  function checkPasswordStrength(password: string): string[] {
    const errors = [];
    if (password.length < 8) errors.push("au moins 8 caractères");
    if (!/[A-Z]/.test(password)) errors.push("une majuscule");
    if (!/[a-z]/.test(password)) errors.push("une minuscule");
    if (!/[0-9]/.test(password)) errors.push("un chiffre");
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push("un caractère spécial");
    return errors;
  }

  // Inscription utilisateur
  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const username = (form.elements.namedItem("username") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;
    const category = (form.elements.namedItem("category") as HTMLSelectElement).value;

    try {
      const errors = checkPasswordStrength(signupPassword);
      if (errors.length > 0) {
        alert("Le mot de passe doit contenir :\n- " + errors.join("\n- "));
        return;
      }

      const res = await fetch(api("signup/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, category }),
      });

      if (!res.ok) throw new Error("Échec de l’inscription");

      const data = await res.json();
      localStorage.setItem("accessToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);

      const resProfile = await fetch(api("me/"), {
        headers: { Authorization: `Bearer ${data.access}` },
      });
      if (!resProfile.ok) throw new Error("Erreur lors du chargement du profil");

      const profile = await resProfile.json();
      setUser(profile);

      setSuccessMessage(`Bienvenue ${profile.username}`);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err: unknown) {
      if (err instanceof Error) alert(err.message);
      else alert("Erreur inconnue");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-parchemin-ancien text-bleu-nuit font-serif border-section-left rounded-xl p-6 w-full max-w-md relative">
        {/* Bouton de fermeture */}
        <button className="absolute top-3 right-4 text-xl" onClick={onClose}>
          ✕
        </button>

        {/* Titre */}
        <h1 className="text-2xl text-center text-brun-chene font-title mb-6">
          {current === "login" ? "Connexion" : "Inscription"}
        </h1>

        {/* Message de confirmation */}
        {successMessage ? (
          <p className="text-center text-vert-sapin-grise font-semibold text-lg fade-in">
            {successMessage}
          </p>
        ) : (
          <>
            {/* Onglets de navigation entre login/signup */}
            <div className="flex justify-center gap-4 mb-6">
              <button
                onClick={() => setCurrent("login")}
                className={`px-4 py-2 rounded-lg border font-semibold transition ${
                  current === "login"
                    ? "buttons-nav-active text-white"
                    : "bg-white/30 text-bleu-nuit"
                }`}
              >
                Connexion
              </button>
              <button
                onClick={() => setCurrent("signup")}
                className={`px-4 py-2 rounded-lg border font-semibold transition ${
                  current === "signup"
                    ? "buttons-nav-active text-white"
                    : "bg-white/30 text-bleu-nuit"
                }`}
              >
                Inscription
              </button>
            </div>

            {/* Formulaire de connexion */}
            {current === "login" ? (
              <form className="space-y-4 text-left" onSubmit={handleLogin}>
                <div>
                  <label className="block font-semibold mb-1">
                    Email ou nom d'utilisateur
                  </label>
                  <input
                    type="text"
                    name="identify"
                    className="w-full px-4 py-2 rounded-lg border border-gris-granit"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Mot de passe</label>
                  <input
                    type="password"
                    name="password"
                    className="w-full px-4 py-2 rounded-lg border border-gris-granit"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-cuivre-dore text-white font-semibold py-3 rounded-lg hover:bg-cuivre-dore/90 transition"
                >
                  Se connecter
                </button>
              </form>
            ) : (
              // Formulaire d’inscription
              <form className="space-y-4 text-left" onSubmit={handleSignup}>
                <div>
                  <label className="block font-semibold mb-1">Nom d'utilisateur</label>
                  <input
                    type="text"
                    name="username"
                    className="w-full px-4 py-2 rounded-lg border border-gris-granit"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-2 rounded-lg border border-gris-granit"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Mot de passe</label>
                  <input
                    type="password"
                    name="password"
                    className="w-full px-4 py-2 rounded-lg border border-gris-granit"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                  />
                  <p className="text-xs text-gris-granit mt-1">
                    Au moins 8 caractères, avec une majuscule, une minuscule, un chiffre et un caractère spécial.
                  </p>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Confirmer le mot de passe</label>
                  <input
                    type="password"
                    className="w-full px-4 py-2 rounded-lg border border-gris-granit"
                    value={confirmSignupPassword}
                    onChange={(e) => setConfirmSignupPassword(e.target.value)}
                    required
                  />
                  {signupPassword &&
                    confirmSignupPassword &&
                    signupPassword !== confirmSignupPassword && (
                      <p className="text-sm text-red-600 mt-1">
                        Les mots de passe ne correspondent pas.
                      </p>
                    )}
                </div>
                <div>
                  <label className="block font-semibold mb-1">Catégorie</label>
                  <select
                    name="category"
                    className="w-full px-4 py-2 rounded-lg border border-gris-granit"
                    required
                  >
                    <option value="user">Visiteur</option>
                    <option value="volunteer">Bénévole</option>
                    <option value="artist">Artiste</option>
                    <option value="partner">Partenaire</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-cuivre-dore text-white font-semibold py-3 rounded-lg hover:bg-cuivre-dore/90 transition"
                >
                  S’inscrire
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
