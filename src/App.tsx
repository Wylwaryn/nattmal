import { useState } from "react";
import Header from "./components/header";
import Home from "./pages/home";
import './App.css'

// Faux composants de page (tu peux les remplacer plus tard)
const Festival = () => <div className="p-6 text-center">🎉 Page du festival</div>;
const Galeries = () => <div className="p-6 text-center">🖼️ Page des galeries</div>;
const Infos = () => <div className="p-6 text-center">ℹ️ Infos pratiques</div>;
const Contact = () => <div className="p-6 text-center">📞 Contact</div>;

function App() {
  const [activePage, setActivePage] = useState("accueil");

  return (
    <div className="bg-bleu-nuit/90 relative min-h-screen z-0">
      <Header activePage={activePage} setActivePage={setActivePage} />

      <main> {/* pour compenser le header fixe */}
        {activePage === "accueil" && <Home />}
        {activePage === "festival" && <Festival />}
        {activePage === "galeries" && <Galeries />}
        {activePage === "infos" && <Infos />}
        {activePage === "contact" && <Contact />}
      </main>
    </div>
  );
}

export default App;
