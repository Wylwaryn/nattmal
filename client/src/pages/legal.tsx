import { useState, useEffect } from "react";

// Composant principal pour la page "Informations légales"
const Legal = () => {
  const [section, setSection] = useState("mentions");

  // Permet de gérer les ancres (hash) dans l'URL pour afficher la bonne section au chargement
  useEffect(() => {
    const anchor = window.location.hash.replace("#", "");
    if (anchor && ["mentions", "cgv", "confidentialite"].includes(anchor)) {
      setSection(anchor);
    }
  }, []);

  return (
    <div
      className="max-w-3xl mx-auto px-4 py-12 font-serif text-bleu-nuit bg-parchemin-ancien border-section-left space-y-10"
      id="legal"
    >
      {/* Titre principal */}
      <h1 className="text-3xl font-title text-brun-chene text-center mb-8">
        Informations légales
      </h1>

      {/* Navigation entre les sections */}
      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        <button
          onClick={() => setSection("mentions")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            section === "mentions"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Mentions légales
        </button>
        <button
          onClick={() => setSection("cgv")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            section === "cgv"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Conditions de vente
        </button>
        <button
          onClick={() => setSection("confidentialite")}
          className={`px-4 py-2 rounded-lg border font-semibold transition ${
            section === "confidentialite"
              ? "buttons-nav-active text-white"
              : "bg-white/30 text-bleu-nuit"
          }`}
        >
          Confidentialité
        </button>
      </div>

      {/* Affichage conditionnel du contenu selon la section sélectionnée */}
      {section === "mentions" && (
        <section className="space-y-4 text-left">
          <h2 className="text-2xl font-bold text-cuivre-dore">
            Mentions légales
          </h2>
          <p>
            Ce site est édité dans le cadre d’un projet scolaire (Náttmál
            Festival).
          </p>
          <p>Responsable de publication : Nom de l’élève / établissement.</p>
          <p>Hébergeur : GitLab Pages / autre service statique.</p>
          <p>
            Toutes les images et ressources utilisées sont libres de droits ou
            générées à des fins pédagogiques.
          </p>
        </section>
      )}

      {section === "cgv" && (
        <section className="space-y-4 text-left">
          <h2 className="text-2xl font-bold text-cuivre-dore">
            Conditions générales de vente
          </h2>
          <p>
            La billetterie du festival est gérée par une plateforme externe. Les
            conditions de vente sont disponibles sur le site partenaire lors de
            l’achat.
          </p>
          <p>
            Les billets ne sont ni remboursables, ni échangeables sauf en cas
            d’annulation de l’événement.
          </p>
          <p>
            Pour toute question, veuillez utiliser le formulaire de contact.
          </p>
        </section>
      )}

      {section === "confidentialite" && (
        <section className="space-y-4 text-left">
          <h2 className="text-2xl font-bold text-cuivre-dore">
            Politique de confidentialité
          </h2>
          <p>
            Ce site collecte uniquement les informations transmises via les
            formulaires de contact.
          </p>
          <p>
            Aucune donnée personnelle n’est vendue ou transmise à des tiers.
          </p>
          <p>
            Vous pouvez à tout moment demander la suppression de vos données en
            nous contactant.
          </p>
        </section>
      )}
    </div>
  );
};

export default Legal;
