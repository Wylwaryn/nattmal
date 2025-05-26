import { useState, useEffect } from "react";
import Header from "./components/header";
import Home from "./pages/home";
import NextFestival from "./pages/next-festival";
import CarteInteractive from "./pages/interactive-map";
import Footer from "./components/footer";
import Infos from "./pages/infos";
import Actualities from "./pages/actualities";
import Contact from "./pages/contact";
import Galeries from "./pages/galeries";
import Legal from "./pages/legal";
import Account from "./pages/account";
import Auth from "./pages/authModal";
import Success from "./pages/success";
import "./App.css";
import { SessionProvider } from "./context/sessionProvider";

function App() {
  // État pour la page active affichée
  const [activePage, setActivePage] = useState("accueil");

  // État pour gérer l'affichage de la modale d'authentification
  const [showAuthModal, setShowAuthModal] = useState(false);

  // État pour savoir si on affiche le formulaire de login ou signup
  const [authSection, setAuthSection] = useState<"login" | "signup">("login");

  // Initialisation : récupération de l'URL et écoute des changements de navigation (boutons retour/suivant du navigateur)
  useEffect(() => {
    const path = window.location.pathname.replace("/", "");
    if (path) setActivePage(path);

    const handlePopState = () => {
      const newPath = window.location.pathname.replace("/", "");
      setActivePage(newPath || "accueil");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Scroll en haut à chaque changement de page, et scroll vers une ancre si présente
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const anchor = window.location.hash;
    if (anchor) {
      const el = document.querySelector(anchor);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    }
  }, [activePage]);

  // Fonction de navigation personnalisée
  const navigate = (path: string) => {
    const [page, section] = path.split(/[#:]/);

    // Gestion spéciale pour la modale d'authentification
    if (page === "auth") {
      setAuthSection((section === "signup" ? "signup" : "login"));
      setShowAuthModal(true);
      return;
    }

    // Sauvegarde de la dernière page visitée (utile pour historique interne)
    const currentPage = activePage;
    if (currentPage && currentPage !== page) {
      sessionStorage.setItem("lastPage", currentPage);
      if (!sessionStorage.getItem("firstPage")) {
        sessionStorage.setItem("firstPage", currentPage);
      }
    }

    setActivePage(page);

    // Gestion des sous-sections mémorisées pour contact et legal
    if (page === "contact" && section) {
      sessionStorage.setItem("contactSection", section);
    }
    if (page === "legal" && section) {
      sessionStorage.setItem("legalSection", section);
    }

    // Mise à jour de l'URL sans recharger la page
    window.history.pushState({}, "", `/${path}`);
  };

  return (
    <SessionProvider>
      <div className="relative min-h-screen z-0">
        <Header activePage={activePage} onNavigate={navigate} />
        <main className="pt-20">
          {/* Affichage conditionnel selon la page active */}
          {activePage === "accueil" && <Home onNavigate={navigate} />}
          {activePage === "next-festival" && <NextFestival />}
          {activePage === "map" && <CarteInteractive />}
          {activePage === "actualities" && (
            <Actualities onNavigate={navigate} />
          )}
          {activePage === "galeries" && <Galeries />}
          {activePage === "infos" && <Infos onNavigate={navigate} />}
          {activePage === "contact" && <Contact />}
          {activePage === "legal" && <Legal />}

          {/* Modale d'authentification conditionnelle */}
          {showAuthModal && (
            <Auth section={authSection} onClose={() => setShowAuthModal(false)} />
          )}

          {activePage === "account" && <Account />}
          {activePage === "success" && <Success />}
          {activePage === "cancel" && (
            <p className="text-center text-rouge-ambre py-12">Paiement annulé.</p>
          )}
        </main>
        <Footer />
      </div>
    </SessionProvider>
  );
}

export default App;
