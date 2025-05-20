import { useEffect, useState } from "react";

const Auth = () => {
  const [section, setSection] = useState("login");

  useEffect(() => {
    const anchor = window.location.hash.replace("#", "");
    if (["login", "signup"].includes(anchor)) {
      setSection(anchor);
    }
  }, []);
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const identify = (form.elements.namedItem("identify") as HTMLInputElement)
      .value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;

    try {
      const res = await fetch("/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identify, password }),
      });

      if (!res.ok) throw new Error("Échec de la connexion");
      const data = await res.json();

      localStorage.setItem("accessToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);

      alert("Connexion réussie !");
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("Erreur inconnue");
      }
    }
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const username = (form.elements.namedItem("username") as HTMLInputElement)
      .value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const category = (form.elements.namedItem("category") as HTMLSelectElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;

    try {
      const res = await fetch("/api/signup/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, category}),
      });

      if (!res.ok) throw new Error("Échec de l’inscription");
      const data = await res.json();

      localStorage.setItem("accessToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);

      alert("Inscription réussie !");
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("Erreur inconnue");
      }
    }
  };

  return (
    <div
      className="max-w-md mx-auto px-4 py-12 font-serif text-bleu-nuit bg-parchemin-ancien border-section-left space-y-10"
      id="auth"
    >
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
        <form className="space-y-6 text-left" onSubmit={handleLogin}>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="identifier"
              placeholder="Email ou nom d’utilisateur"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Catégorie</label>
            <select
              name="category"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            >
              <option value="user">Visiteur</option>
              <option value="volunteer">Bénévole</option>
              <option value="artist">Artiste</option>
              <option value="partner">Partenaire</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Mot de passe</label>
            <input
              type="password"
              name="password"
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
        <form className="space-y-6 text-left" onSubmit={handleSignup}>
          <div>
            <label className="block font-semibold mb-1">Nom complet</label>
            <input
              type="text"
              name="username"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-2 rounded-lg border border-gris-granit focus:ring-cuivre-dore focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Mot de passe</label>
            <input
              type="password"
              name="password"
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
