import { useEffect, useState } from "react";
import { motion } from "framer-motion"; // Librairie d'animation pour React
import { authFetch } from "../utils/authFetch"; // Fetch personnalisé avec authentification
import { api } from "../utils/api"; // Générateur d'URL d'API (ex: /api/artists/)

interface Artist {
  id: number;
  name: string;
  picture: string;
}

interface ArtistsProps {
  preview?: boolean; // Mode d'affichage limité à 3 artistes
}

const Artists = ({ preview }: ArtistsProps) => {
  const [artistsList, setArtistsList] = useState<Artist[]>([]); // Liste complète récupérée via l'API

  useEffect(() => {
    // Appel de l'API à l'affichage initial pour récupérer la liste des artistes
    const fetchArtists = async () => {
      try {
        const res = await authFetch(api("artists/"));
        if (!res.ok) throw new Error("Erreur lors du chargement des artistes");
        const data = await res.json();
        setArtistsList(data); // Stocke les artistes dans le state
      } catch (err) {
        console.error(err);
      }
    };
    fetchArtists();
  }, []);

  // En mode preview, on limite l'affichage à 3 artistes
  const visibleArtists = preview ? artistsList.slice(0, 3) : artistsList;

  // Définition des animations (plus rapide en preview)
  const previewAnim = {
    initial: { opacity: 0, scale: 0.8 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const fullAnim = {
    initial: { opacity: 0, scale: 0.8 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const anim = preview ? previewAnim : fullAnim;

  return (
    <section id="artists" className="py-4 sm:py-8 lg:py-12">
      {/* Titre affiché uniquement hors preview */}
      {!preview && (
        <h2 className="text-center text-cuivre text-4xl md:text-6xl font-title mb-2 sm:mb-12 text-rouge-ambre">
          ARTISTES
        </h2>
      )}

      {/* Liste des artistes : horizontale (scroll) en plein, grille en preview */}
      <ul
        className={
          preview
            ? "flex flex-wrap justify-center gap-4 px-4 xl:mt-20"
            : "flex gap-6 overflow-x-auto px-4 py-2 scrollbar-hide bg-brun-chene/40"
        }
      >
        {visibleArtists.map((artist) => (
          <motion.li
            initial={anim.initial}
            whileInView={anim.animate}
            key={artist.id}
            className={
              preview
                ? "flex flex-col items-center border-2 border-cuivre text-bleu-ciel bg-bleu-nuit rounded-xl p-2 w-28 sm:w-40"
                : "flex flex-col items-center border-2 border-cuivre text-bleu-ciel bg-bleu-nuit rounded-xl p-2 min-w-36 sm:w-40"
            }
          >
            {/* Affiche l'image de l'artiste (chemin nettoyé) */}
            <img
              src={`/artists/${artist.picture.split("/").pop()}`}
              alt={artist.name}
              className="w-full h-auto mb-4 rounded"
            />
            <p className="font-semibold text-center">{artist.name}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Artists;
