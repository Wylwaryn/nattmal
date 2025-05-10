import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-radial-footer text-bleu-nuit py-8 px-4 text-center font-serif">
      <div className="w-full mx-auto flex flex-row justify-between gap-6">
        {/* Mentions légales */}
        <p className="text-sm">
          © Náttmál Festival 2025 — Tous droits réservés.
        </p>
        <p className="text-sm underline hover:text-cuivre transition-colors cursor-pointer">
          Mentions légales
        </p>
        <div className="flex gap-6">
          <a
            href="#"
            aria-label="Facebook"
            className="hover:text-cuivre transition-colors"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="hover:text-cuivre transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="hover:text-cuivre transition-colors"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
