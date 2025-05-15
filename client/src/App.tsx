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
import Auth from "./pages/auth";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("accueil");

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
  useEffect(() => {
    // Toujours remettre le scroll tout en haut, même avec une ancre
    window.scrollTo({ top: 0, behavior: "instant" });

    // Puis si une ancre est présente, scroll vers l’élément après un petit délai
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

  const navigate = (path: string) => {
    const [page, section] = path.split(/[#:]/);

    const currentPage = activePage;
    if (currentPage && currentPage !== page) {
      sessionStorage.setItem("lastPage", currentPage);
      if (!sessionStorage.getItem("firstPage")) {
        sessionStorage.setItem("firstPage", currentPage);
      }
    }

    setActivePage(page);
    if (page === "contact" && section) {
      sessionStorage.setItem("contactSection", section);
    }
    if (page === "legal" && section) {
      sessionStorage.setItem("legalSection", section);
    }
    window.history.pushState({}, "", `/${path}`);
  };

  return (
    <div className="relative min-h-screen z-0">
      <Header activePage={activePage} onNavigate={navigate} />
      <main className="pt-20">
        {activePage === "accueil" && <Home onNavigate={navigate} />}
        {activePage === "next-festival" && <NextFestival />}
        {activePage === "map" && <CarteInteractive />}
        {activePage === "actualities" && <Actualities onNavigate={navigate} />}
        {activePage === "galeries" && <Galeries />}
        {activePage === "infos" && <Infos onNavigate={navigate} />}
        {activePage === "contact" && <Contact />}
        {activePage === "legal" && <Legal />}
        {activePage === "auth" && <Auth />}
        {activePage === "account" && <Account />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
