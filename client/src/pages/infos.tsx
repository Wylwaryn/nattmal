import { useState } from "react";
import GeneralsInfos from "../components/general-infos";
import Transport from "../components/transports";
import FAQ from "../components/FAQ";

// Props attendues : fonction de navigation (ex: onNavigate("map"))
interface InfosProps {
  onNavigate: (path: string) => void;
}

const Infos = ({ onNavigate }: InfosProps) => {
  // État local pour suivre la section active (générales / transport / FAQ)
  const [activeSection, setActiveSection] = useState("generales");

  return (
    <div className="bg-parchemin-ancien/90 border-section-right text-bleu-nuit font-serif px-4 py-16 max-w-screen-lg mx-auto">
      
      {/* Mini-navbar interne avec 3 boutons pour changer de section */}
      <div className="flex flex-wrap justify-center mt-4 gap-4 mb-10">
        <button
          onClick={() => setActiveSection("generales")}
          className={`px-4 py-2 rounded-lg font-semibold border ${
            activeSection === "generales"
              ? "buttons-nav-active text-white"
              : "bg-transparent text-bleu-nuit"
          } transition`}
        >
          Infos générales
        </button>
        <button
          onClick={() => setActiveSection("transport")}
          className={`px-4 py-2 rounded-lg font-semibold border ${
            activeSection === "transport"
              ? "buttons-nav-active text-white"
              : "bg-transparent text-bleu-nuit"
          } transition`}
        >
          Transport
        </button>
        <button
          onClick={() => setActiveSection("faq")}
          className={`px-4 py-2 rounded-lg font-semibold border ${
            activeSection === "faq"
              ? "buttons-nav-active text-white"
              : "bg-transparent text-bleu-nuit"
          } transition`}
        >
          FAQ
        </button>
      </div>

      {/* Affichage conditionnel selon la section sélectionnée */}
      <div>
        {activeSection === "generales" && (
          <GeneralsInfos onNavigate={onNavigate} />
        )}
        {activeSection === "transport" && <Transport />}
        {activeSection === "faq" && <FAQ />}
      </div>
    </div>
  );
};

export default Infos;
