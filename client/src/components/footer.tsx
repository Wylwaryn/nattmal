import { Facebook, Instagram, Twitter } from "lucide-react";
import FooterPlanDuSite from "./footerSiteMap";
// import ManualTicketForm from "./manualTicketForm"; // (optionnel, désactivé ici)

const Footer = () => {
  return (
    <footer className="bg-bleu-nuit text-bleu-ciel py-10 px-4 font-serif">
      {/* Wrapper principal en 3 colonnes, responsive */}
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Colonne 1 : Infos pratiques */}
        <div className="text-sm space-y-2">
          <h3 className="text-lg font-semibold mb-4">Infos pratiques</h3>
          <p>📍 Lieu : Forêt de Norðheim</p>
          <p>📅 Dates : 19 → 22 juin 2025</p>
          <p>⛺ Camping gratuit sur place</p>
          <p>📞 Contact : contact@nattmal.fr</p>
        </div>

        {/* Colonne 2 : Plan du site (via composant FooterPlanDuSite) */}
        <div className="text-sm">
          <FooterPlanDuSite />
        </div>

        {/* Colonne 3 : Réseaux sociaux + copyright */}
        <div className="text-sm space-y-4">
          <h3 className="text-lg font-semibold mb-4 text-center md:text-right">Suivez-nous</h3>
          <div className="flex justify-center md:justify-end gap-5">
            <a href="#" aria-label="Facebook" className="hover:text-cuivre-dore transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-cuivre-dore transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-cuivre-dore transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
          <p className="text-center md:text-right text-xs text-gris-granit mt-6">
            © 2025 Náttmál Festival — Tous droits réservés.
          </p>
        </div>
      </div>

      {/* Zone désactivée pour un futur formulaire manuel de billets */}
      {/* <ManualTicketForm /> */}
    </footer>
  );
};

export default Footer;
