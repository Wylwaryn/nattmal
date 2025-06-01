import { motion } from "framer-motion";
import Artists from "./artists";
import Programmation from "./programmation";

interface FestivalProps {
  onNavigate: (page: string) => void;
}

const Festivals = ({ onNavigate }: FestivalProps) => {
  return (
    <section
      id="festivals"
      className="w-full px-[clamp(1rem,5vw,3rem)] py-16 flex flex-col gap-16 bg-parchemin-ancien border-section-right"
    >
      {/* Bloc principal : "Prochain festival" */}
      <motion.div id="next-festival" className="w-full flex flex-col gap-12">
        {/* Titre animé */}
        <motion.h2
          initial={{ opacity: 0, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-title text-center text-brun-chene"
        >
          Prochain festival
        </motion.h2>

        {/* Deux cartes côte à côte (ou en colonne sur mobile) */}
        <motion.div className="flex flex-col lg:flex-row gap-8 w-full">

          {/* Carte 1 : Artistes */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 bg-gris-granit/50 backdrop-blur-sm rounded-xl lg:w-1/2 p-6 shadow-lg flex flex-col justify-between"
          >
            <div>
              <h3 className="text-3xl font-title mb-4 text-brun-chene">Artistes</h3>
              {/* Composant enfants : liste partielle des artistes */}
              <Artists preview />
              <p className="text-base font-body text-white/90">
                Un aperçu des groupes et musiciens invités pour cette édition.
              </p>
            </div>
            <button
              onClick={() => {
                onNavigate("next-festival");
                window.history.replaceState({}, "", "/next-festival#artists");
              }}
              className="mt-6 self-start px-4 py-2 text-white rounded-lg shadow buttons-infos"
            >
              En savoir plus
            </button>
          </motion.div>

          {/* Carte 2 : Programmation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 bg-gris-granit/50 backdrop-blur-sm lg:w-1/2 rounded-xl p-6 shadow-lg flex flex-col justify-between"
          >
            <div>
              <h3 className="text-3xl font-title mb-4 text-brun-chene">Programmation</h3>
              {/* Composant enfants : aperçu filtré de la programmation */}
              <Programmation preview />
              <p className="text-base font-body text-white/90">
                Les moments forts du festival : concerts, ateliers, rituels...
              </p>
            </div>
            <button
              onClick={() => {
                onNavigate("next-festival");
                window.history.replaceState({}, "", "/next-festival#programmation");
              }}
              className="mt-6 self-start px-4 py-2 text-white rounded-lg shadow buttons-infos"
            >
              En savoir plus
            </button>
          </motion.div>

        </motion.div>
      </motion.div>
    </section>
  );
};

export default Festivals;
