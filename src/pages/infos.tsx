import { motion } from "framer-motion";
interface InfosProps {
  onNavigate: (page: string) => void;
}
const Infos = ({ onNavigate }: InfosProps) => {
  return (
    <div id="infos" className="bg-parchemin-ancien/90 border-section-right text-bleu-nuit font-serif px-4 py-10 max-w-screen-lg mx-auto space-y-10 flex flex-col justify-center text-center">
      <h1 className="text-3xl font-title text-center mb-8 text-brun-chene">Infos Pratiques</h1>

      <section className="flex flex-col items-center">
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Liens pratiques
        </h2>
        <div className="flex flex-wrap justify-around gap-4 w-7/8 sm:w-full lg:w-3/4">
          <motion.button
            onClick={() => onNavigate("map")}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="w-48 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
          >
            Carte interactive
          </motion.button>
          <motion.button
            onClick={() => onNavigate("next-festival")}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="w-48 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
          >
            Prochain festival
          </motion.button>
          <motion.button
            onClick={() => onNavigate("transport")}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="w-48 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
          >
            Infos transports
          </motion.button>
        </div>
      </section>

      {/* Camping */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">Camping</h2>
        <p>
          Le camping gratuit est accessible à tous les détenteurs d’un billet.
          Il est ouvert du mercredi 18 juin à 14h au lundi 23 juin à midi.
          Prévoir tentes, lampes, vêtements chauds pour la nuit.
        </p>
      </section>

      {/* Objets interdits */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Objets interdits
        </h2>
        <p>
          Pour des raisons de sécurité, les objets suivants sont interdits sur
          le site du festival : bouteilles en verre, armes, drogues, feux
          d’artifice, réchauds à gaz, etc.
        </p>
      </section>

      {/* Accessibilité */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Accessibilité
        </h2>
        <p>
          Le site est partiellement accessible aux personnes à mobilité réduite.
          Des zones adaptées sont prévues, ainsi qu’une équipe d’accueil formée.
          Merci de nous contacter en amont pour faciliter votre venue.
        </p>
      </section>

      {/* Règles générales */}
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Règles générales
        </h2>
        <p>
          Respect du site, des autres festivaliers et des consignes de sécurité
          est essentiel. Le festival se veut convivial, inclusif et
          bienveillant. Toute personne ne respectant pas ces principes pourra
          être exclue sans remboursement.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Accès transports
        </h2>
      </section>
    </div>
  );
};

export default Infos;
