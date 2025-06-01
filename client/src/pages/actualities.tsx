import { useEffect, useState } from "react";
import { authFetch } from "../utils/authFetch";
import { api } from "../utils/api";

interface ActualitiesProps {
  onNavigate: (path: string) => void;
}

// Définition du type pour chaque actualité
type Actualite = {
  date: string;
  title: string;
  content: string;
  route: string;
  linkLabel: string;
};

const Actualities = ({ onNavigate }: ActualitiesProps) => {
  const [eventsData, setEventsData] = useState<Actualite[]>([]);

  // Récupération des actualités à l’affichage initial
  useEffect(() => {
    const fetchActualities = async () => {
      try {
        const res = await authFetch(api("actualities/"));
        if (!res.ok)
          throw new Error("Erreur lors du chargement des actualités");
        const data = await res.json();
        setEventsData(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchActualities();
  }, []);

  return (
    <div
      className="max-w-3xl bg-parchemin-ancien border-section-right mx-auto px-4 py-12 font-serif text-bleu-nuit"
      id="actualities"
    >
      {/* Titre principal */}
      <h1 className="text-3xl font-title text-center text-brun-chene mb-12 mt-4">
        Actualités du festival
      </h1>

      {/* Timeline verticale avec les actualités */}
      <div className="relative border-l-4 border-cuivre-dore pl-6 space-y-10">
        {eventsData.map((event, index) => (
          <div key={index} className="relative group">
            {/* Point sur la frise */}
            <div className="absolute -left-[30px] top-1 w-5 h-5 bg-cuivre-dore rounded-full border-2 border-white shadow-md" />
            
            {/* Contenu de l’actualité */}
            <p className="text-sm italic text-gris-granit">{event.date}</p>
            <h2 className="text-xl font-bold mb-1 text-cuivre-dore">
              {event.title}
            </h2>
            <p className="mb-2">{event.content}</p>
            
            {/* Bouton d’action vers une page liée */}
            <button
              onClick={() => onNavigate(event.route)}
              className="text-sm font-semibold underline text-rouge-ambre hover:text-vert-sapin transition"
            >
              {event.linkLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Actualities;
