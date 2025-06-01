import { motion } from "framer-motion";

interface GeneralsInfosProps {
  onNavigate: (page: string) => void; // Fonction pour naviguer vers une autre page (carte, prochain festival, etc.)
}

const GeneralsInfos = ({ onNavigate }: GeneralsInfosProps) => {
  return (
    <div
      id="infos"
      className="text-bleu-nuit font-serif gap-6 flex flex-col justify-center text-center"
    >
      {/* Titre principal */}
      <h1 className="text-3xl font-title text-center mb-8 text-brun-chene">
        Infos Pratiques
      </h1>

      {/* Section : liens rapides */}
      <section className="flex flex-col items-center">
        <h2 className="text-xl font-bold text-cuivre-dore mb-2">
          Liens pratiques
        </h2>
        <div className="flex flex-wrap justify-around gap-4 w-3/4 sm:w-full lg:w-1/2">
          {/* Bouton vers la carte interactive */}
          <motion.button
            onClick={() => onNavigate("map")}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="w-48 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
          >
            Carte interactive
          </motion.button>

          {/* Bouton vers le prochain festival */}
          <motion.button
            onClick={() => onNavigate("next-festival")}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="w-48 font-bold px-6 py-3 rounded-2xl shadow-lg buttons-sections"
          >
            Prochain festival
          </motion.button>
        </div>
      </section>

      {/* Bloc central : infos pratiques par thématique */}
      <div className="w-2/3 flex flex-col gap-6 self-center">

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
            Le site est partiellement accessible aux personnes à mobilité
            réduite. Des zones adaptées sont prévues, ainsi qu’une équipe
            d’accueil formée. Merci de nous contacter en amont pour faciliter
            votre venue.
          </p>
        </section>

        {/* Règlement intérieur */}
        <section>
          <h2 className="text-xl font-bold text-cuivre-dore mb-2">
            Règles générales
          </h2>
          <p>
            Respect du site, des autres festivaliers et des consignes de
            sécurité est essentiel. Le festival se veut convivial, inclusif et
            bienveillant. Toute personne ne respectant pas ces principes pourra
            être exclue sans remboursement.
          </p>
        </section>
      </div>
    </div>
  );
};

export default GeneralsInfos;
