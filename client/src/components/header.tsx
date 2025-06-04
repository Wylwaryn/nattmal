import { useState, useRef, useEffect } from "react";
import { useSession } from "../hook/useSession"; // Hook custom pour gérer la session utilisateur
import useScrollHeader from "../hook/useScrollHeader"; // Hook custom pour cacher/montrer le header en scrollant
import { useSectionInView } from "../hook/useSectionInView"; // Hook custom pour savoir si une section est visible à l'écran
import Logo from "/logo.png"; // Logo du festival

// Props attendues par le Header : une fonction de navigation + la page active
interface HeaderProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

const Header = ({ onNavigate, activePage }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false); // État du menu burger
  const headerRef = useRef<HTMLElement>(null); // Référence pour appliquer le comportement scroll
  const { transform, isScrolling } = useScrollHeader(headerRef, false); // Hook scroll
  const { user, setUser } = useSession(); // Données de session utilisateur
  const isTicketVisible = useSectionInView("tickets"); // Permet de détecter si la section "Billets" est visible

  // Gestion du menu burger : fermeture en cas de clic extérieur ou touche Échap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("button, nav")) return;
      setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <header
      ref={headerRef}
      style={{
        transform,
        transition: isScrolling
          ? "none"
          : "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="fixed top-0 w-full z-50 flex flex-wrap items-center lg:px-4 bg-radial-header text-bleu-nuit min-h-20 lg:max-h-20"
    >
      {/* Colonne 1 : Logo, clic vers l'accueil */}
      <div className="flex items-center h-20 basis-2/12 sm:basis-1/12 lg:basis-1/12">
        <button
          onClick={() => {
            onNavigate("accueil");
            setIsOpen(false);
          }}
          className="flex items-center h-full w-full"
          aria-label="Retour à l'accueil"
        >
          <img
            src={Logo}
            alt="Logo du festival"
            className="w-auto max-h-20 p-2 rounded-full"
          />
        </button>
      </div>

      {/* Colonne 2 : Titre centré */}
      <div className="flex items-center justify-end max-h-20 basis-8/12 sm:basis-7/12 lg:basis-5/12">
        <h1 className="text-lg sm:text-xl lg:text-3xl xl:text-4xl font-title tracking-wide text-center">
          Náttmál Festival – ᚾᚨᛏᛏᛘᚨᛚ
        </h1>
      </div>

      {/* Colonne 3 : Bouton menu burger pour mobile */}
      <div className="flex items-center justify-end max-h-20 basis-1/12 sm:basis-4/12 lg:hidden">
        <button
          className="lg:hidden p-2"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg
              className="w-6 h-6 text-brun-chene"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 text-brun-chene"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Menu de navigation principal */}
      <nav
        id="main-nav"
        className={`w-full ${isOpen ? "flex" : "hidden"} flex-col items-center gap-4 py-4 font-subtitle text-bleu-nuit md:text-sm xl:text-lg lg:flex lg:flex-row lg:justify-end lg:items-center lg:w-auto lg:bg-transparent lg:py-0 lg:basis-6/12`}
      >
        {/* Boutons de navigation vers les différentes pages */}
        <button
          onClick={() => {
            onNavigate("accueil");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "accueil" && !isTicketVisible
              ? "text-brun-chene underline"
              : ""
          }`}
        >
          Accueil
        </button>
        <button
          onClick={() => {
            onNavigate("actualities");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "actualities" ? "text-brun-chene underline" : ""
          }`}
        >
          Actualités
        </button>
        {/* Scroll vers la section tickets */}
        <a
          href="/#tickets"
          className={`subtitle hover:text-brun-chene ${
            isTicketVisible ? "text-brun-chene underline" : ""
          }`}
        >
          Billets
        </a>
        <button
          onClick={() => {
            onNavigate("galeries");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "galeries" ? "text-brun-chene underline" : ""
          }`}
        >
          Galeries
        </button>
        <button
          onClick={() => {
            onNavigate("infos");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "infos" ? "text-brun-chene underline" : ""
          }`}
        >
          Infos
        </button>
        <button
          onClick={() => {
            onNavigate("contact");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "contact" ? "text-brun-chene underline" : ""
          }`}
        >
          Contact
        </button>
      </nav>

      {/* Barre utilisateur (login/signup ou compte/déconnexion selon session) */}
      <div className="fixed right-2 top-[5.5rem] z-10 text-xs md:text-sm font-medium text-bleu-ciel bg-brun-chene/50 px-1 font-serif rounded-full">
        {!user ? (
          <>
            <button
              onClick={() => onNavigate("auth#login")}
              className="hover:underline mr-2"
            >
              Login
            </button>
            |
            <button
              onClick={() => onNavigate("auth#signup")}
              className="hover:underline ml-2"
            >
              Sign-Up
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onNavigate("account")}
              className="hover:underline mr-2"
            >
              Mon compte
            </button>
            |
            <button
              onClick={() => {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                setUser(null);
                onNavigate("accueil");
              }}
              className="hover:underline ml-2"
            >
              Déconnexion
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
