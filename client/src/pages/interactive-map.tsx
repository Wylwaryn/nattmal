import { useState, useRef, useEffect } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { authFetch } from "../utils/authFetch";
import { api } from "../utils/api";
import mapImage from "/map-festival.png";
import CheckboxFilter from "../components/map-filter";
import ZoneInfoPanel from "../components/zoneInfoPanel";

interface Zone {
  id: string;
  name: string;
  x: number;
  y: number;
  zoneType: string;
  info: string;
}

const categories = [
  { label: "Entrées", value: "entree" },
  { label: "Scènes", value: "scene" },
  { label: "Toilettes", value: "toilette" },
  { label: "Snacks", value: "snack" },
  { label: "Enfants", value: "kids" },
  { label: "Souvenirs", value: "boutique" },
];

const CarteInteractive = () => {
  const [zones, setZones] = useState<Zone[]>([]);
  const [filters, setFilters] = useState<string[]>([]);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const infoRef = useRef<HTMLDivElement | null>(null);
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

  const toggleFilter = (value: string) => {
    setFilters((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const visibleZones = zones.filter(
    (zone) => filters.length === 0 || filters.includes(zone.zoneType)
  );
  const handleZoneClick = (zone: Zone) => {
    setSelectedZone(zone);
    setTimeout(() => {
      infoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100); // petite attente pour que l'encart soit monté dans le DOM
  };
  return (
    <section className="flex flex-col relative w-full min-h-[600px] items-center rounded-xl shadow-lg overflow-hidden">
      <CheckboxFilter
        filters={filters}
        onToggleFilter={toggleFilter}
        categories={categories}
      />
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
            <image
              href={mapImage}
              x="0"
              y="0"
              width="400"
              height="600"
              preserveAspectRatio="none"
            />
            {visibleZones.map((zone: Zone) => (
              <g key={zone.id} onClick={() => handleZoneClick(zone)}>
                <circle
                  cx={zone.x}
                  cy={zone.y}
                  r={30}
                  fill="#b45309"
                  className="cursor-pointer hover:fill-rouge-ambre"
                />
                <text
                  x={zone.x}
                  y={zone.y + 5}
                  textAnchor="middle"
                  fill="white"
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
