import { useState, useRef, useEffect } from "react";
import useScrollHeader from "../hook/useScrollHeader";
import Logo from "../assets/logo.png";

interface HeaderProps {
  setActivePage: (page: string) => void;
  activePage: string;
}

const Header = ({ setActivePage, activePage }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { transform, isScrolling } = useScrollHeader(headerRef, false);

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
      className="sticky top-0 w-full z-50 flex flex-wrap items-center lg:px-4 bg-radial-header text-bleu-nuit min-h-20"
    >
      {/* Colonne 1 : Logo */}
      <div className="flex items-center h-min-20 basis-2/12 sm:basis-1/12 lg:basis-1/12">
        <button
          onClick={() => {
            setActivePage("accueil");
            setIsOpen(false);
          }}
          className="flex items-center h-full w-full"
          aria-label="Retour à l'accueil"
        >
          <img
            src={Logo}
            alt="Logo du festival"
            className="w-full h-auto p-2 rounded-full"
          />
        </button>
      </div>

      {/* Colonne 2 : Titre */}
      <div className="flex items-center justify-end h-min-20 basis-8/12 sm:basis-7/12 lg:basis-6/12">
        <h1 className="text-md sm:text-xl lg:text-3xl xl:text-4xl font-title tracking-wide text-center">
          Náttmál Festival – ᚾᚨᛏᛏᛘᚨᛚ
        </h1>
      </div>

      {/* Colonne 3 : Bouton burger */}
      <div className="flex items-center justify-end h-min-20 basis-1/12 sm:basis-4/12 lg:hidden">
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

      {/* Navigation : un seul bloc, responsive */}
      <nav
        id="main-nav"
        className={`
          w-full ${isOpen ? "flex" : "hidden"} 
          flex-col items-center gap-4 py-4 font-subtitle
          text-bleu-nuit md:text-sm xl:text-lg
          lg:flex lg:flex-row lg:justify-end lg:items-center lg:w-auto lg:bg-transparent lg:py-0 lg:basis-5/12
        `}
      >
        <button
          onClick={() => {
            setActivePage("accueil");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "accueil" ? "text-brun-chene underline" : ""
          }`}
        >
          Accueil
        </button>
        <button
          onClick={() => {
            setActivePage("festival");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "festival" ? "text-brun-chene underline" : ""
          }`}
        >
          Le Festival
        </button>
        <button
          onClick={() => {
            setActivePage("galeries");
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
            setActivePage("infos");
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
            setActivePage("contact");
            setIsOpen(false);
          }}
          className={`subtitle hover:text-brun-chene ${
            activePage === "contact" ? "text-brun-chene underline" : ""
          }`}
        >
          Contact
        </button>
      </nav>
    </header>
  );
};

export default Header;
