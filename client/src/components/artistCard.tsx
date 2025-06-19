import { motion } from "framer-motion";
import { useEffect } from "react";
import type { Artist } from "../types/artistListType";

interface Props {
  artist: Artist;
  onClose: () => void;
  origin: { x: number; y: number; width: number; height: number } | null;
}

const ArtistCard = ({ artist, onClose, origin }: Props) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!origin) return null;

  const targetWidth = 384;
  const scale = origin.width / targetWidth;
  const translateX = origin.x + origin.width / 2 - window.innerWidth / 2;
  const translateY = origin.y + origin.height / 2 - window.innerHeight / 2;

  const getImagePath = (path: string) => `/artists/${path.split("/").pop()}`;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale, x: translateX, y: translateY, opacity: 0 }}
        animate={{
          scale: 1,
          x: 0,
          y: 0,
          opacity: 1,
          transition: { duration: 0.4, ease: "easeOut" },
        }}
        exit={{
          scale,
          x: translateX,
          y: translateY,
          opacity: 0,
          transition: { duration: 0.2, ease: "easeIn" },
        }}
        className="relative w-full max-w-md min-h-[20rem] bg-bleu-nuit text-white rounded-2xl shadow-xl p-6 mx-4 overflow-hidden"
      >
        {/* Bouton de fermeture */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cuivre hover:text-rouge-ambre text-xl font-bold z-10"
        >
          ✕
        </button>

        {/* Image */}
        <img
          src={getImagePath(artist.picture)}
          alt={artist.name}
          className="w-28 h-auto object-contain mx-auto mb-4"
        />

        {/* Nom */}
        <h3 className="text-center text-xl font-title mb-2">{artist.name}</h3>

        {/* Audio si dispo */}
        {artist.youtube ? (
          <div className="text-center mt-4">
            <a
              href={artist.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cuivre underline hover:text-rouge-ambre text-sm font-medium"
            >
              Voir sur YouTube
            </a>
          </div>
        ) : (
          <p className="text-sm italic text-center text-gris-granit mt-4">
            Pas de lien YouTube disponible
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

export default ArtistCard;
