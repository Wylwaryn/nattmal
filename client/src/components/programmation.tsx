import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { authFetch } from "../utils/authFetch";
import { api } from "../utils/api";
import useIsMobile from "../hook/useIsMobile"; // Hook custom pour savoir si on est sur mobile

// Correspondance entre nom de jour et date réelle du festival
const dayMap: Record<string, number> = {
  Jeudi: 17,
  Vendredi: 18,
  Samedi: 19,
  Dimanche: 20,
};

// Transforme une chaîne du type "Vendredi 20h30 - 22h00" en objets Date
function parseSchedule(schedule: string): [Date | null, Date | null] {
  const match = schedule.match(/(\w+) (\d{1,2})h(\d{2}) - (\d{1,2})h(\d{2})/);
  if (!match) return [null, null];
  const [, dayName, h1, m1, h2, m2] = match;
  const day = dayMap[dayName];
  if (!day) return [null, null];

  const start = new Date(2025, 6, day, parseInt(h1), parseInt(m1));
  const end = new Date(2025, 6, day, parseInt(h2), parseInt(m2));
  if (end <= start) end.setDate(end.getDate() + 1); // Cas rare : horaire après minuit
  return [start, end];
}

// Permet de savoir dans quel créneau horaire on est
function getTimeSlot(date: Date): string {
  const hour = date.getHours();
  if (8 <= hour && hour < 12) return "Matin";
  if (12 <= hour && hour < 17) return "Après-midi";
  if (17 <= hour && hour < 22) return "Soir";
  return "Nuit";
}

// Types d’artistes et d’événements
interface Artist {
  id: number;
  name: string;
  picture: string;
}

interface Event {
  id: number;
  name: string;
  category: string;
  description: string;
  schedule: string;
  picture: string;
  zone: string;
  artist?: Artist;
}

// Props du composant : sceneName (filtrage forcé), preview (affichage résumé)
interface Props {
  sceneName?: string;
  preview?: boolean;
}

const Programmation = ({ sceneName, preview }: Props) => {
  const [programList, setProgramList] = useState<Event[]>([]); // Liste complète des événements
  const [selectedCategory, setSelectedCategory] = useState(""); // Filtre par catégorie
  const [selectedScene, setSelectedScene] = useState(""); // Filtre par scène
  const [selectedSlot, setSelectedSlot] = useState(""); // Filtre par créneau

  const now = new Date(2025, 6, 17, 10, 45); // Date "simulée" pour affichage des événements à venir

  // Fonction pour choisir quelle image afficher selon le type d’événement
  const getImagePath = (event: Event) => {
    const filename = (path: string) => path.split("/").pop() || path;

    if (
      ["Concert", "Danse", "DJ Set"].includes(event.category) &&
      event.artist?.picture
    ) {
      return `/artists/${filename(event.artist.picture)}`;
    }

    return `/events/${filename(event.picture)}`;
  };

  // Récupération des événements à l’affichage
  useEffect(() => {
    const fetchProgrammation = async () => {
      try {
        const res = await authFetch(api("programmation/"));
        if (!res.ok)
          throw new Error("Erreur lors du chargement de la programmation");
        const data = await res.json();
        setProgramList(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProgrammation();
  }, []);

  // Préparation des valeurs uniques pour les filtres
  const categories = Array.from(new Set(programList.map((p) => p.category)));
  const scenes = Array.from(new Set(programList.map((p) => p.zone)));
  const slots = [
    { label: "Matin 8h - 12h", value: "Matin" },
    { label: "Après-midi 12h - 17h", value: "Après-midi" },
    { label: "Soir 17h - 22h", value: "Soir" },
    { label: "Nuit 22h - 8h", value: "Nuit" },
  ];

  // Filtrage des événements selon les critères
  const filtered = programList
    .filter((event) => {
      const [start, end] = parseSchedule(event.schedule);
      if (!start || !end || now > end) return false;
      if (sceneName && event.zone !== sceneName) return false;
      if (selectedScene && event.zone !== selectedScene) return false;
      if (selectedCategory && event.category !== selectedCategory) return false;
      if (selectedSlot && getTimeSlot(start) !== selectedSlot) return false;
      return true;
    })
    .sort((a, b) => {
      const [startA] = parseSchedule(a.schedule);
      const [startB] = parseSchedule(b.schedule);
      if (!startA || !startB) return 0;
      return startA.getTime() - startB.getTime(); // Tri par heure
    });

  const isMobile = useIsMobile();
  const finalList = preview
    ? isMobile
      ? filtered.slice(0, 1)
      : filtered.slice(0, 2)
    : filtered;

  const isFullView = !preview && !sceneName;

  return (
    <section className="py-4 sm:py-8 lg:py-12" id="programmation">
      {isFullView && (
        <h2 className="text-center text-rouge-ambre text-4xl lg:text-6xl font-title mb-8">
          PROGRAMME
        </h2>
      )}

      {/* Filtres (uniquement en vue générale) */}
      {!sceneName && (
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <select
            className="border px-3 py-1 rounded"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Par catégorie</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            className="border px-3 py-1 rounded"
            value={selectedScene}
            onChange={(e) => setSelectedScene(e.target.value)}
          >
            <option value="">Par scène</option>
            {scenes.map((scene) => (
              <option key={scene} value={scene}>
                {scene}
              </option>
            ))}
          </select>
          <select
            className="border px-3 py-1 rounded"
            value={selectedSlot}
            onChange={(e) => setSelectedSlot(e.target.value)}
          >
            <option value="">Par horaire</option>
            {slots.map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Liste des événements filtrés */}
      <ul
        className={
          preview
            ? "flex flex-row justify-center gap-4 sm:px-4"
            : "flex gap-6 overflow-x-auto py-2 scrollbar-hide bg-brun-chene/40 px-4"
        }
      >
        {finalList.map((event) => {
          const [start, end] = parseSchedule(event.schedule);
          const isNow = start && end && now >= start && now <= end;

          return (
            <motion.li
              key={event.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className={
                preview
                  ? "w-72 text-center border border-cuivre rounded-xl p-4 bg-bleu-nuit text-bleu-ciel"
                  : "min-w-48 text-center sm:w-60 border border-cuivre rounded-xl p-4 bg-bleu-nuit text-bleu-ciel"
              }
            >
              <img
                src={getImagePath(event)}
                alt={event.name}
                className="rounded mb-2"
              />
              <h3 className="font-bold">{event.name}</h3>
              {isNow && (
                <span className="text-xs text-green-400 font-semibold">
                  🟢 En cours
                </span>
              )}
              <p className="text-sm">{event.category}</p>
              <p className="text-sm">{event.name}</p>
              <p className="text-sm">Scène : {event.zone}</p>
              <p className="text-sm">Horaire : {event.schedule}</p>
            </motion.li>
          );
        })}
        {/* Aucun événement trouvé après filtrage */}
        {filtered.length === 0 && (
          <li className="text-center text-gray-400 italic">
            Aucun événement correspondant.
          </li>
        )}
      </ul>
    </section>
  );
};

export default Programmation;
