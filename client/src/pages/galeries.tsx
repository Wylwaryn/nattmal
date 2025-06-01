import { useEffect, useState } from "react";
import { authFetch } from "../utils/authFetch";
import { api } from "../utils/api";

// Structure d'une galerie pour une édition donnée
interface GalleryEntry {
  year: string;
  photos: string[];
  videos: string[];
}

const Galeries = () => {
  const [galleryData, setGalleryData] = useState<GalleryEntry[]>([]);

  // Chargement des galeries au montage du composant
  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const res = await authFetch(api("galleries/"));
        if (!res.ok) throw new Error("Erreur de chargement des galeries");
        const data = await res.json();
        setGalleryData(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchGalleries();
  }, []);

  return (
    <div className="px-4 py-12 max-w-screen-lg mx-auto font-serif text-bleu-nuit bg-parchemin-ancien border-section-left">
      <h1 className="text-3xl font-title text-center text-brun-chene mb-12 mt-4">
        Galerie du festival
      </h1>

      {/* Une section par année (édition) */}
      {galleryData.map((entry, index) => (
        <section key={index} className="mb-16">
          <h2 className="text-2xl font-bold text-cuivre-dore mb-6">
            Édition {entry.year}
          </h2>

          {/* PHOTOS */}
          {entry.photos?.length > 0 && (
            <article className="mb-8">
              <h3 className="text-xl font-semibold mb-2">Photos</h3>
              <div className="flex overflow-x-auto gap-4 pb-2">
                {entry.photos.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Photo ${idx + 1}`}
                    className="h-48 rounded-lg object-cover shadow"
                  />
                ))}
              </div>
            </article>
          )}

          {/* VIDEOS */}
          {entry.videos?.length > 0 && (
            <article>
              <h3 className="text-xl font-semibold mb-2">Vidéos</h3>
              <div className="flex overflow-x-auto gap-4 pb-2">
                {entry.videos.map((src, idx) => (
                  <video
                    key={idx}
                    src={src}
                    controls
                    className="h-48 rounded-lg shadow"
                  />
                ))}
              </div>
            </article>
          )}
        </section>
      ))}
    </div>
  );
};

export default Galeries;
