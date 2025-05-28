import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { authFetch } from "../utils/authFetch";
import { api } from "../utils/api";

interface Artist {
  id: number;
  name: string;
  picture: string;
}

interface ArtistsProps {
  preview?: boolean;
}

const Artists = ({ preview }: ArtistsProps) => {
  const [artistsList, setArtistsList] = useState<Artist[]>([]);

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const res = await authFetch(api("artists/"));
        if (!res.ok) throw new Error("Erreur lors du chargement des artistes");
        const data = await res.json();
        setArtistsList(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchArtists();
  }, []);

  const visibleArtists = preview ? artistsList.slice(0, 3) : artistsList;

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
      {!preview && (
        <h2 className="text-center text-cuivre text-4xl md:text-6xl font-title mb-2 sm:mb-12 text-rouge-ambre">
          ARTISTES
        </h2>
      )}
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