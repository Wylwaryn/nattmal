import { motion } from "framer-motion";
import { useEffect } from "react";
import type { Partner } from "../types/partenerListType";

interface Props {
  partner: Partner;
  onClose: () => void;
  origin: { x: number; y: number; width: number; height: number } | null;
}

const PartnerCard = ({ partner, onClose, origin }: Props) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!origin) return null;

  // Calculs pour scale + translate
  const targetWidth = 384; // valeur logique pour max-w-md (~24rem)
  const scale = origin.width / targetWidth;
  const translateX = origin.x + origin.width / 2 - window.innerWidth / 2;
  const translateY = origin.y + origin.height / 2 - window.innerHeight / 2;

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
        {/* Bouton fermer */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cuivre hover:text-rouge-ambre text-xl font-bold z-10"
        >
          ✕
        </button>

        {/* Logo */}
        <img
          src={getImagePath(partner.picture)}
          alt={partner.name}
          className="w-28 h-auto object-contain mx-auto mb-4"
        />

        {/* Nom */}
        <h3 className="text-center text-xl font-title mb-2">{partner.name}</h3>

        {/* Description */}
        <p className="text-center font-serif text-sm text-white/90 mb-4 px-2">
          {partner.description}
        </p>

        {/* Lien ou non */}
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
