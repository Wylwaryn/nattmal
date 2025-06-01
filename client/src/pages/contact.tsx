import { useState, useEffect } from "react";
import ContactUsager from "../components/contact-users";
import ContactPartenaire from "../components/contact-partners";
import ContactBenevole from "../components/contact-volunteers";
import ContactArtiste from "../components/contact-artists";

const Contact = () => {
  // Type de formulaire affiché (par défaut : usager)
  const [type, setType] = useState("usager");

  // Permet de préremplir le type depuis une redirection (via sessionStorage)
  useEffect(() => {
    const stored = sessionStorage.getItem("contactSection");
    if (stored) {
      setType(stored);
      sessionStorage.removeItem("contactSection");
    }
  }, []);

  return (
    <div
      className="max-w-3xl mx-auto px-4 py-12 font-serif text-bleu-nuit bg-parchemin-ancien border-section-left"
      id="contact"
    >
      <h1 className="text-3xl font-title text-center text-brun-chene mb-10 mt-4">
        Nous contacter
      </h1>

      {/* Navigation pour choisir le type de formulaire */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        <button
          onClick={() => setType("usager")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "usager"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Usager
        </button>
        <button
          onClick={() => setType("partenaire")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "partenaire"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Partenaire
        </button>
        <button
          onClick={() => setType("benevole")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "benevole"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Bénévole
        </button>
        <button
          onClick={() => setType("artiste")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "artiste"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Artiste
        </button>
      </div>

      {/* Affichage du formulaire selon le type choisi */}
      {type === "usager" && <ContactUsager />}
      {type === "partenaire" && <ContactPartenaire />}
      {type === "benevole" && <ContactBenevole />}
      {type === "artiste" && <ContactArtiste />}
    </div>
  );
};

export default Contact;
