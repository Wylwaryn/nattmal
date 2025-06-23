import { useRef, useState } from "react";
import { useSession } from "../hook/useSession";
import useScrollHeader from "../hook/useScrollHeader";
import Logo from "/logo.png";
import Navbar from "./navbar";
import clsx from "clsx";

interface HeaderProps {
  onNavigate: (page: string) => void;
}

const Header = ({ onNavigate }: HeaderProps) => {
  const headerRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { user, setUser } = useSession();
  const { shrinkProgress } = useScrollHeader(); // ← important

  return (
    <header
      ref={headerRef}
      className={clsx(
        "header",
        "fixed top-0 w-full z-50 flex flex-wrap items-center lg:px-4",
        "bg-radial-header text-bleu-nuit transition-all duration-300", // styles constants
        shrinkProgress < 1 ? "expanded" : "shrinked" // classes dynamiques
      )}
    >
      {/* Logo */}
      <div className="flex items-center basis-2/12 sm:basis-1/12 transition-all duration-300">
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
            className={clsx(
              "header__logo w-auto p-2 rounded-full transition-all duration-300"
            )}
          />
        </button>
      </div>

      {/* Titre */}
      <div className="flex items-center justify-center basis-8/12 sm:basis-9/12 lg:basis-10/12 transition-all duration-300">
        <h1
          className={clsx(
            "header__title font-title tracking-wide text-center transition-all duration-300"
          )}
        >
          Náttmál Festival – ᚾᚨᛏᛏᛘᚨᛚ
        </h1>
      </div>

      {/* Burger */}
      <div className="flex items-center justify-center basis-1/12 z-50">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Ouvrir/fermer le menu"
          className="header__burger p-2 text-bleu-nuit hover:text-brun-chene transition-all duration-300"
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

      {/* Nav */}
      <Navbar
        onNavigate={onNavigate}
        activePage="accueil"
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      {/* Utilisateur */}
      <div className={clsx("header-login fixed right-2 z-10 text-xs md:text-sm font-medium text-bleu-ciel bg-brun-chene/50 px-1 font-serif rounded-full", shrinkProgress > 1 ? "expanded" : "shrinked")}>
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
