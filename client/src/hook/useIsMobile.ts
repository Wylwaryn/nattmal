import { useEffect, useState } from "react";

// Hook personnalisé qui détecte si l’écran est considéré comme "mobile"
const useIsMobile = () => {
  // État local qui contient true si la largeur de l'écran est < 768px (mobile)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    // Fonction appelée à chaque redimensionnement de la fenêtre
    const handleResize = () => setIsMobile(window.innerWidth < 768);

    // On écoute l'événement resize
    window.addEventListener("resize", handleResize);

    // Nettoyage à la désactivation du composant
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile; // true ou false selon la taille de l'écran
};

export default useIsMobile;
