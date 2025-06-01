import { useEffect, useState } from "react";
import { motion } from "framer-motion"; // Librairie d'animation React simple et performante

// Props attendues : fonction de navigation pour changer de page (SPA)
interface introProps {
  onNavigate: (page: string) => void;
}

const Intro = ({ onNavigate }: introProps) => {
  const [visible, setVisible] = useState(false); // Gère l'effet de fade-in général

  // Lance le fade-in progressif après un court délai
  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      id="intro"
      className={`border-section-left w-full py-16 px-4 transition-opacity duration-1000 ease-out min-h-screen ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Bloc principal animé verticalement à l'apparition */}
      <motion.div
        className="max-w-3xl mx-auto text-center h-full intro-content rounded-md mt-4"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Titre principal avec animation d'échelle et d'opacité */}
        <motion.h1
          className="text-4xl md:text-7xl font-title mb-6 text-rouge-ambre"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
        >
          Un voyage sonore au cœur des traditions vikings
        </motion.h1>

        {/* Paragraphe d’introduction immersive avec animation progressive */}
        <motion.p
          className="text-lg md:text-2xl font-body text-linear-intro mb-5"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.9 }}
        >
          Náttmál Festival t'invite à une immersion totale dans l’univers
          nordique. Musiques tribales, danses anciennes, rituels oubliés… Entre
          fjords et tambours, ressens le souffle des dieux.
        </motion.p>

        {/* Bouton animé vers la carte interactive */}
        <motion.button
          onClick={() => onNavigate("map")}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-48 font-bold px-6 py-3 rounded-2xl shadow-lg self-center buttons-sections"
        >
          Carte interactive
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Intro;
