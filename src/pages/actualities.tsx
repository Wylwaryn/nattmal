import rawEvents from "../data/actualities.json";

interface ActualitiesProps {
  onNavigate: (path: string) => void;
}

type Actualite = {
  date: string;
  title: string;
  content: string;
  route: string;
  linkLabel: string;
};

const Actualities = ({ onNavigate }: ActualitiesProps) => {
  const eventsData = rawEvents as Actualite[];

  return (
    <div
      className="max-w-3xl bg-parchemin-ancien border-section-right mx-auto px-4 py-12 font-serif text-bleu-nuit"
      id="actualities"
    >
      <h1 className="text-3xl font-title text-center text-brun-chene mb-12">
        Actualités du festival
      </h1>

      <div className="relative border-l-4 border-cuivre-dore pl-6 space-y-10">
        {eventsData.map((event, index) => (
          <div key={index} className="relative group">
            <div className="absolute -left-[30px] top-1 w-5 h-5 bg-cuivre-dore rounded-full border-2 border-white shadow-md" />
            <p className="text-sm italic text-gris-granit">{event.date}</p>
            <h2 className="text-xl font-bold mb-1 text-cuivre-dore">{event.title}</h2>
            <p className="mb-2">{event.content}</p>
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
