import { useState } from "react";
import GeneralsInfos from "../components/infos-générales";
import Transport from "../components/transports";
import FAQ from "../components/FAQ";

interface InfosProps {
  onNavigate: (path: string) => void;
}

const Infos = ({ onNavigate }: InfosProps) => {
  const [activeSection, setActiveSection] = useState("generales");

  return (
    <div className="bg-parchemin-ancien/90 border-section-right text-bleu-nuit font-serif px-4 py-10 max-w-screen-lg mx-auto space-y-10">
      
      {/* Mini-navbar interne centrale */}
      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => setActiveSection("generales")}
          className={`px-4 py-2 rounded-lg font-semibold border ${activeSection === "generales" ? "buttons-nav-active text-white" : "bg-transparent text-bleu-nuit"} transition`}
        >
          Infos générales
        </button>
        <button
          onClick={() => setActiveSection("transport")}
          className={`px-4 py-2 rounded-lg font-semibold border ${activeSection === "transport" ? "buttons-nav-active text-white" : "bg-transparent text-bleu-nuit"} transition`}
        >
          Transport
        </button>
        <button
          onClick={() => setActiveSection("faq")}
          className={`px-4 py-2 rounded-lg font-semibold border ${activeSection === "faq" ? "buttons-nav-active text-white" : "bg-transparent text-bleu-nuit"} transition`}
        >
          FAQ
        </button>
      </div>

      {/* Contenu selon section active */}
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
