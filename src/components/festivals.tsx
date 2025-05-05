import { motion } from "framer-motion";
import Artists from "./artists";
import Programmation from "./programmation";

interface FestivalProps {
    onNavigate: (page: string) => void;
  }

const Festivals = ({ onNavigate }: FestivalProps) => {
    return (
        <motion.section
            id="festivals"
            initial={{ opacity: 0, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full px-[clamp(1rem,5vw,3rem)] py-16 flex flex-col gap-16 bg-gris-granit"
        >
            {/* Bloc 1 : Accès au festival */}
            <div
                id="acces-festival"
                className="w-full flex flex-col md:flex-row items-center justify-center gap-16"
            >
                {/* Lien vers infos pratiques */}
                <motion.button
                    onClick={() => onNavigate("infos")}
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="min-w-64 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
                    >
                    Infos pratiques
                </motion.button>

                <motion.button
                    onClick={() => onNavigate("galeries")}
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="min-w-64 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
                    >
                    Galerie
                </motion.button>
            </div>

            {/* Bloc 2 : Prochain festival */}
            <motion.div id="next-festival" className="w-full flex flex-col gap-12">
                <motion.h2 
                    initial={{ opacity: 0, y: 0 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-3xl md:text-4xl font-title text-center text-radial-rouge">
                    Prochain festival
                </motion.h2>

                <motion.div className="flex flex-col md:flex-row gap-8 w-full">
                    {/* Carte Artistes */}
                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex-1 bg-bleu-ciel/30 backdrop-blur-sm rounded-xl p-6 shadow-lg flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-title mb-4 text-radial-rouge">Artistes</h3>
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

                    {/* Carte Programmation */}
                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex-1 bg-bleu-ciel/30 backdrop-blur-sm rounded-xl p-6 shadow-lg flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-title mb-4 text-radial-rouge">Programmation</h3>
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
        </motion.section>
    );
}

export default Festivals