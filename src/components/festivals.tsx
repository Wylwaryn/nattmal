// components/Festivals.tsx

// import { Artists } from "./Artists";
// import { Programmation } from "./Programmation";

export function Festivals() {
  return (
    <section
      id="festivals"
      className="w-full px-[clamp(1rem,5vw,3rem)] py-[clamp(2rem,8vw,6rem)] flex flex-col gap-16"
    >
      {/* Bloc 1 : Accès au festival */}
      <div
        id="acces-festival"
        className="w-full flex flex-col md:flex-row items-center justify-center gap-8"
      >
        {/* Lien vers infos pratiques */}
        <a
          href="#infos-pratiques"
          className="bg-accent-or text-white font-bold px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition-transform"
        >
          Infos pratiques
        </a>

        {/* Lien vers galerie */}
        <a
          href="#galerie"
          className="bg-accent-or text-white font-bold px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition-transform"
        >
          Galerie
        </a>
      </div>

      {/* Bloc 2 : Prochain festival */}
      <div id="next-festival" className="w-full flex flex-col gap-12">
        <h2 className="text-3xl md:text-4xl font-title text-center">
          Prochain festival
        </h2>

        {/* Liste des artistes */}
        {/* <Artists /> */}

        {/* Programmation */}
        {/* <Programmation /> */}
      </div>
    </section>
  );
}
