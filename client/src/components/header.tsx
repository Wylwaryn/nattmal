import { useRef, useState } from "react";
import { useSession } from "../hook/useSession"; // Hook custom pour gérer la session utilisateur
import useScrollHeader from "../hook/useScrollHeader"; // Hook custom pour cacher/montrer le header en scrollant
import Logo from "/logo.png"; // Logo du festival
import Navbar from "./navbar";

// Props attendues par le Header : une fonction de navigation + la page active
interface HeaderProps {
  onNavigate: (page: string) => void;
}

const Header = ({ onNavigate }: HeaderProps) => {
  const headerRef = useRef<HTMLElement>(null); // Référence pour appliquer le comportement scroll
  const [isOpen, setIsOpen] = useState(false);
  const { transform, isScrolling } = useScrollHeader(headerRef, false); // Hook scroll
  const { user, setUser } = useSession(); // Données de session utilisateur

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
      <div className="flex items-center h-20 basis-2/12 sm:basis-1/12">
        <button
          onClick={() => {
            onNavigate("accueil");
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
      <div className="flex items-center justify-center max-h-20 basis-7/12 sm:basis-9/12 lg:basis-10/12">
        <h1 className="text-lg sm:text-xl lg:text-3xl xl:text-4xl font-title tracking-wide text-center">
          Náttmál Festival – ᚾᚨᛏᛏᛘᚨᛚ
        </h1>
      </div>

      {/* Bouton burger pour ouvrir la nav */}
      <div className="flex items-center justify-center h-20 px-4 basis-1/12 z-50">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Ouvrir/fermer le menu"
          className="p-2 text-bleu-nuit hover:text-brun-chene transition"
        >
          {isOpen ? (
            <svg
              className="w-7 h-7"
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
              className="w-7 h-7"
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
      <Navbar 
        onNavigate={onNavigate} 
        activePage="accueil"
        isOpen={isOpen}
        setIsOpen={setIsOpen} />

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
