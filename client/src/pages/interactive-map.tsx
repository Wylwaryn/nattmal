import { useState, useRef, useEffect } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { authFetch } from "../utils/authFetch";
import { api } from "../utils/api";
import mapImage from "/map-festival.png";
import CheckboxFilter from "../components/map-filter";
import ZoneInfoPanel from "../components/zoneInfoPanel";

// Type pour les zones chargées depuis le backend
interface Zone {
  id: string;
  name: string;
  x: number;
  y: number;
  zoneType: string;
  info: string;
}

// Catégories disponibles pour le filtre
const categories = [
  { label: "Entrées", value: "entree" },
  { label: "Scènes", value: "scene" },
  { label: "Toilettes", value: "toilette" },
  { label: "Snacks", value: "snack" },
  { label: "Enfants", value: "kids" },
  { label: "Souvenirs", value: "boutique" },
];

const CarteInteractive = () => {
  const [zones, setZones] = useState<Zone[]>([]); // Données des zones (scènes, snacks, etc.)
  const [filters, setFilters] = useState<string[]>([]); // Filtres actifs
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null); // Zone sélectionnée
  const infoRef = useRef<HTMLDivElement | null>(null); // Pour scroll auto vers l'encart info

  const getColorByType = (type: string) => {
    switch (type) {
      case "scene":
        return "#fde68a"; // jaune clair
      case "snack":
        return "#bbf7d0"; // vert menthe
      case "toilette":
        return "#bfdbfe"; // bleu ciel
      case "entree":
        return "#e9d5ff"; // violet pastel
      case "kids":
        return "#fcd34d"; // jaune vif
      case "boutique":
        return "#e5e7eb"; // gris clair
      default:
        return "#fef3c7"; // crème
    }
  };

  // Chargement initial des zones depuis l'API
  useEffect(() => {
    const fetchZones = async () => {
      try {
        const res = await authFetch(api("zones/"));
        if (!res.ok) throw new Error("Erreur lors du chargement des zones");
        const data = await res.json();
        setZones(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchZones();
  }, []);

  // Fonction de toggle pour les filtres
  const toggleFilter = (value: string) => {
    setFilters((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  // Zones affichées selon les filtres sélectionnés
  const visibleZones = zones.filter(
    (zone) => filters.length === 0 || filters.includes(zone.zoneType)
  );

  // Lorsqu'on clique sur une zone, on l'affiche + scroll vers le bas
  const handleZoneClick = (zone: Zone) => {
    setSelectedZone(zone);
    setTimeout(() => {
      infoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <section className="flex flex-col relative w-full min-h-[600px] items-center rounded-xl shadow-lg overflow-hidden">
      {/* Filtres par type de zone */}
      <CheckboxFilter
        filters={filters}
        onToggleFilter={toggleFilter}
        categories={categories}
      />

      {/* Zone zoomable et pan avec la carte SVG */}
      <TransformWrapper
        initialScale={0.9}
        minScale={0.5}
        maxScale={4}
        doubleClick={{ disabled: true }}
        panning={{ disabled: true }}
        pinch={{ disabled: false }}
        wheel={{ disabled: true }}
      >
        <TransformComponent wrapperClass="w-full h-full">
          <svg
            viewBox="0 0 400 600"
            width="400"
            height="600"
            className="block mb-6"
          >
            {/* Image de fond */}
            <image
              href={mapImage}
              x="0"
              y="0"
              width="400"
              height="600"
              preserveAspectRatio="none"
            />
            {/* Zones interactives */}
            {visibleZones.map((zone: Zone) => (
              <g key={zone.id} onClick={() => handleZoneClick(zone)}>
                <circle
                  cx={zone.x}
                  cy={zone.y}
                  r={30}
                  fill={getColorByType(zone.zoneType)}
                  className="cursor-pointer hover:fill-rouge-ambre"
                />
                <text
                  x={zone.x}
                  y={zone.y + 5}
                  textAnchor="middle"
                  fill="#000"
                  fontSize="14"
                  fontFamily="Vollkorn, serif"
                >
                  {zone.name}
                </text>
              </g>
            ))}
          </svg>
        </TransformComponent>
      </TransformWrapper>

      {/* Panneau d'information affiché quand une zone est sélectionnée */}
      {selectedZone && (
        <div ref={infoRef}>
          <ZoneInfoPanel
            zone={selectedZone}
            onClose={() => setSelectedZone(null)}
          />
        </div>
      )}
    </section>
  );
};

export default CarteInteractive;
