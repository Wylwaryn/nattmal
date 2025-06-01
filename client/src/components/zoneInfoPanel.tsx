import Programmation from "./programmation";
import { useEffect, useState } from "react";
import { authFetch } from "../utils/authFetch";
import SnackMenuCard from "./snackMenuCard";
import { api } from "../utils/api";

// Type de zone (scène, snack, etc.)
interface Zone {
  id: string;
  name: string;
  x: number;
  y: number;
  zoneType: string;
  info: string;
}

// Type de snack lié à une zone
interface Snack {
  id: string;
  name: string;
  type: string;
  plats: string[];
  accompagnements: string[];
  zone_name: string;
}

interface Props {
  zone: Zone;           // Zone à afficher
  onClose: () => void;  // Fonction pour fermer le panneau
}

const ZoneInfoPanel = ({ zone, onClose }: Props) => {
  const [snacks, setSnacks] = useState<Snack[]>([]); // Liste des snacks si la zone en contient

  // Charger les snacks si la zone est de type snack
  useEffect(() => {
    if (zone.zoneType === "snack") {
      const fetchSnacks = async () => {
        try {
          const res = await authFetch(api("snacks/"));
          if (!res.ok) throw new Error("Erreur lors du chargement des snacks");
          const data = await res.json();
          setSnacks(data);
        } catch (err) {
          console.error(err);
        }
      };
      fetchSnacks();
    }
  }, [zone]);

  // Choisit dynamiquement le contenu à afficher selon le type de zone
  const renderContent = () => {
    switch (zone.zoneType) {
      case "scene":
        return (
          <div className="overflow-x-auto max-w-full">
            <Programmation sceneName={zone.name} />
          </div>
        );
      case "snack":
        return (
          <div className="flex flex-col lg:flex-row items-center gap-6">
            {snacks.map((snack) => (
              <SnackMenuCard key={snack.id} snack={snack} />
            ))}
          </div>
        );
      case "kids":
        return (
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae
            quod ratione excepturi labore, hic eveniet suscipit facilis fugit
            corrupti nesciunt! <br />
            <span>merci de pas laisser vos enfants seuls</span>
          </p>
        );
      case "toilette":
        return <p>Merci de laisser ces zones propres</p>;
      case "boutique":
        return <p>{zone.name} Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat possimus dicta quod nobis, nostrum distinctio sint corrupti magni. Vitae eveniet quae inventore magni ipsa veritatis.</p>;
      case "entree":
        return <p>{zone.info}</p>;
      default:
        return <p>Type de zone non reconnu.</p>;
    }
  };

  return (
    <div className="items-center right-4 bg-white rounded-lg shadow-xl p-4 min-w-[280px] max-w-[100vw] z-50 border border-gray-300">
      {/* En-tête du panneau avec bouton de fermeture */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold">{zone.name}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-black">
          ✕
        </button>
      </div>
      {/* Contenu selon le type de zone */}
      {renderContent()}
    </div>
  );
};

export default ZoneInfoPanel;
