import { useEffect, useState } from "react";

const Auth = () => {
  const [section, setSection] = useState("login");

  useEffect(() => {
    const anchor = window.location.hash.replace("#", "");
    if (["login", "signup"].includes(anchor)) {
      setSection(anchor);
    }
  }, []);

  return (
    <div className="max-w-md mx-auto px-4 py-12 font-serif text-bleu-nuit bg-parchemin-ancien border-section-left space-y-10" id="auth">
      <h1 className="text-3xl font-title text-center text-brun-chene mb-4">
        {section === "login" ? "Connexion" : "Inscription"}
      </h1>

      {/* Mini-navigation */}
      <div className="flex justify-center gap-4 mb-4">
        <button
          onClick={() => setSection("login")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            section === "login"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Connexion
        </button>
        <button
          onClick={() => setSection("signup")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            section === "signup"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Inscription
        </button>
      </div>

      {/* Formulaire : Connexion */}
      {section === "login" && (
        <form className="space-y-6 text-left">
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Mot de passe</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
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
      )}

      {/* Formulaire : Inscription */}
      {section === "signup" && (
        <form className="space-y-6 text-left">
          <div>
            <label className="block font-semibold mb-1">Nom complet</label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Mot de passe</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-cuivre-dore text-white font-semibold py-3 rounded-lg hover:bg-cuivre-dore/90 transition"
          >
            S’inscrire
          </button>
        </form>
      )}
    </div>
  );
};

export default Auth;