import { useEffect, useState, useRef } from "react";

// Hook personnalisé qui gère le comportement du header lors du scroll
const useScrollHeader = (
  headerRef: React.RefObject<HTMLElement | null>, // Référence vers le header
  isManualScrolling = false // Si true, désactive le comportement auto
) => {
  const [translateY, setTranslateY] = useState(0); // Décalage vertical du header
  const [isScrolling, setIsScrolling] = useState(false); // True pendant le scroll
  const lastScrollY = useRef(0); // Position précédente du scroll
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null); // Pour gérer le délai de snap

  // 1. Premier useEffect : réagit au scroll de la page
  useEffect(() => {
    const handleScroll = () => {
      if (!headerRef.current) return;
      if (isManualScrolling) return;

      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current; // Différence de scroll
      const headerHeight = headerRef.current.offsetHeight;

      // Calcul du nouveau décalage du header
      setTranslateY((prev) => {
        let next = prev - delta;
        next = Math.min(Math.max(next, -headerHeight), 0); // Clamp entre -headerHeight et 0
        return next;
      });

      lastScrollY.current = currentScrollY;
      setIsScrolling(true); // Active l'état "en train de scroller"
    };

    // Écouteur sur le scroll
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [headerRef, isManualScrolling]);

  // 2. Deuxième useEffect : déclenche un "snap" automatique après une pause
  useEffect(() => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      if (!headerRef.current) return;
      if (isManualScrolling) return;

      const headerHeight = headerRef.current.offsetHeight;
      const visiblePart = headerHeight + translateY;
      const visibleRatio = visiblePart / headerHeight;

      // Règles de snap
      if (window.scrollY < headerHeight * 0.75) {
        setTranslateY(0); // Toujours visible en haut de page
      } else if (visibleRatio < 0.5) {
        setTranslateY(-headerHeight); // Cache le header
      } else {
        setTranslateY(0); // Affiche le header
      }

      setIsScrolling(false); // Fin du scroll
    }, 150); // Délai après l'arrêt du scroll

    return () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [translateY, headerRef, isManualScrolling]);

  // Retourne les valeurs nécessaires au composant : la transformation CSS + l'état
  return {
    transform: `translateY(${translateY}px)`, // Appliqué au style du header
    isScrolling,
  };
};

export default useScrollHeader;
