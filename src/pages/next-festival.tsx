import Artists from "../components/artists";
import Programmation from "../components/programmation";
import { motion } from "framer-motion";
// import CarteInteractive from "../components/interactive-map";

interface NextFestivalProps {
  onNavigate: (page: string) => void;
}

const NextFestival = ({onNavigate}: NextFestivalProps) => {
  return (
    <section
      id="next-festival"
      className="w-full flex flex-col bg-bleu-ciel/40 gap-8 py-16 scroll-mt-[100px]"
    >
      <h1 className="w-full text-radial-rouge text-5xl text-center border-rouge-ambre border-2 py-6 rounded-lg">
        Infos du prochain festival
      </h1>
      <Artists />
      <Programmation />
      <motion.button
        onClick={() => onNavigate("map")}
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="min-w-40 sm:min-w-64 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
      >
          Cartes interactive
      </motion.button>
      {/* <CarteInteractive /> */}
    </section>
  );
}

export default NextFestival;
