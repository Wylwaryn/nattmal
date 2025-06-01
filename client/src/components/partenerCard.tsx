import { motion } from "framer-motion";
import { useEffect } from "react";
import type { Partner } from "../types/partenerListType";

// Props attendues : partenaire à afficher, fonction de fermeture, et position d’origine (pour l’animation)
interface Props {
  partner: Partner;
  onClose: () => void;
  origin: { x: number; y: number; width: number; height: number } | null;
}

const PartnerCard = ({ partner, onClose, origin }: Props) => {
  // Permet de fermer la carte avec la touche "Échap"
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Si l'origine n'est pas définie (ex: aucun élément cliqué), ne rien afficher
  if (!origin) return null;

  // Préparation des calculs pour l'animation de zoom depuis la position d'origine
  const targetWidth = 384; // largeur finale cible (max-w-md en tailwind)
  const scale = origin.width / targetWidth; // facteur de zoom
  const translateX = origin.x + origin.width / 2 - window.innerWidth / 2;
  const translateY = origin.y + origin.height / 2 - window.innerHeight / 2;

  // Récupère uniquement le nom du fichier depuis le chemin complet
  const getImagePath = (path: string) => {
    const filename = path.split("/").pop() || path;
    return `/partners/${filename}`;
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Carte principale : animée à l’ouverture et à la fermeture */}
      <motion.div
        initial={{
          scale: scale,
          x: translateX,
          y: translateY,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          x: 0,
          y: 0,
          opacity: 1,
          transition: { duration: 0.4, ease: "easeOut" },
        }}
        exit={{
          scale: scale,
          x: translateX,
          y: translateY,
          opacity: 0,
          transition: { duration: 0.2, ease: "easeIn" },
        }}
        className="relative w-full max-w-md min-h-[20rem] bg-bleu-nuit text-white rounded-2xl shadow-xl p-6 mx-4 overflow-hidden"
      >
        {/* Bouton de fermeture (croix) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cuivre hover:text-rouge-ambre text-xl font-bold z-10"
        >
          ✕
        </button>

        {/* Image/logo du partenaire */}
        <img
          src={getImagePath(partner.picture)}
          alt={partner.name}
          className="w-28 h-auto object-contain mx-auto mb-4"
        />

        {/* Nom du partenaire */}
        <h3 className="text-center text-xl font-title mb-2">{partner.name}</h3>

        {/* Description textuelle du partenaire */}
        <p className="text-center font-serif text-sm text-white/90 mb-4 px-2">
          {partner.description}
        </p>

        {/* Lien vers le site si disponible, sinon texte informatif */}
        {partner.url !== "#" ? (
          <div className="text-center mt-4">
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cuivre underline hover:text-rouge-ambre text-sm font-medium"
            >
              {partner.website}
            </a>
          </div>
        ) : (
          <p className="text-sm text-gris-granit italic text-center">
            Pas de site
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

export default PartnerCard;
