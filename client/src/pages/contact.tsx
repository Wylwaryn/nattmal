import { useState, useEffect } from "react";
import ContactUser from "../components/contact-users";
import ContactPartner from "../components/contact-partners";
import Contactvolunteer from "../components/contact-volunteers";
import Contactartist from "../components/contact-artists";

const Contact = () => {
  // Type de formulaire affiché (par défaut : user)
  const [type, setType] = useState("user");

  // Permet de présélectionner le type depuis une redirection (via sessionStorage)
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
          onClick={() => setType("user")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "user"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Visiteur
        </button>
        <button
          onClick={() => setType("partner")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "partner"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Partenaire
        </button>
        <button
          onClick={() => setType("volunteer")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "volunteer"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Bénévole
        </button>
        <button
          onClick={() => setType("artist")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            type === "artist"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Artiste
        </button>
      </div>

      {/* Affichage du formulaire selon le type choisi */}
      {type === "user" && <ContactUser />}
      {type === "partner" && <ContactPartner />}
      {type === "volunteer" && <Contactvolunteer />}
      {type === "artist" && <Contactartist />}
    </div>
  );
};

export default Contact;
