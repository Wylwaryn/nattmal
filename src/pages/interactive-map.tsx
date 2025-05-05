import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import zones from "../data/zones_final.json";
import mapImage from "../assets/map-festival.png";
import CheckboxFilter from "../components/map-filter";
import { useFestivalFilters } from "../hook/useFestivalFilters";

interface Zone {
  id: string;
  name: string;
  x: number;
  y: number;
  zoneType: string;
  info: string;
}

const CarteInteractive = () => {
  const { filters, /*toggleFilter*/ } = useFestivalFilters();
  const visibleZones = zones.filter((zone) =>
  filters.zoneType.length === 0 || filters.zoneType.includes(zone.zoneType)
);

  return (
    <section className="flex flex-col relative w-full h-[600] bg-gris-granit items-center rounded-xl shadow-lg overflow-hidden">
      <CheckboxFilter />
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent wrapperClass="w-full h-full">
        <svg viewBox="0 0 400 600" width="400" height="600" className="block">
            <image
                href={mapImage}
                x="0"
                y="0"
                width="400"                
                height="600"
                preserveAspectRatio="none"
            />
            {visibleZones.map((zone: Zone) => (
              <g key={zone.id} >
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
    </section>
  );
}

export default CarteInteractive