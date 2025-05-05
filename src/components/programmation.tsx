import programList from "../data/programmation.json";
import { motion } from "framer-motion";
interface ProgrammationProps {
    preview?: boolean;
  }

const Programmation = ({ preview }: ProgrammationProps) => {
    const visibleProgram = preview ? programList.slice(0, 2) : programList;

    const previewAnim = {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
      };
    
      // Animation "complète"
      const fullAnim = {
        initial: { opacity: 0, scale:0.8 },
        animate: { opacity: 1, scale:1, transition: { duration: 1, ease: "easeOut" } },
      };
    
      const anim = preview ? previewAnim : fullAnim;

    return (
        <section className="py-12"
                id="programmation">
            {!preview && (
                <h2 className="text-center text-cuivre text-4xl md:text-6xl font-title mb-12 text-rouge-ambre">
                    PROGRAMME
                </h2>
            )}
            <ul
                className={
                    preview
                      ? "flex flex-wrap justify-center gap-4 sm:px-4"
                      : "flex gap-6 overflow-x-auto py-2 scrollbar-hide bg-brun-chene/40 px-4"
                  }
            >
                {visibleProgram.map((program) => (
                <motion.li 
                    initial={anim.initial}
                    whileInView={anim.animate}
                    key={program.id} 
                    className={
                        preview 
                            ? "flex flex-col items-center border-2 border-cuivre text-center text-bleu-ciel bg-bleu-nuit rounded-xl p-4 w-36 sm:w-44 xl:w-60 2xl:w-72 overflow-auto"
                            : "flex flex-col items-center border-2 border-cuivre text-center text-bleu-ciel bg-bleu-nuit rounded-xl p-4 min-w-72 overflow-auto"
                    }
                >
                    <img src={program.picture} alt={program.name} className="w-full h-auto mb-2 rounded" />
                    <p className="font-bold text-center">{program.name}</p>
                    <p className="text-sm">Scène : {program.scene}</p>
                    <p className="text-sm">Horaire : {program.schedule}</p>
                </motion.li>
                ))}
            </ul>
        </section>
    )
}

export default Programmation