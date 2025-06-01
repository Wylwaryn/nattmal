// Hook personnalisé pour détecter si une section est visible à l’écran
// Utile pour déclencher des animations ou mettre à jour une navigation

import { useEffect, useState } from "react";

// id : identifiant HTML de la section à observer
export const useSectionInView = (id: string) => {
  const [inView, setInView] = useState(false); // true si visible à l'écran

  useEffect(() => {
    const section = document.getElementById(id);
    if (!section) return; // Si la section n'existe pas, on arrête

    // On crée un observer pour surveiller la visibilité
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting), // Met à jour l’état selon la visibilité
      { threshold: 0.5 } // Se déclenche quand 50 % de la section est visible
    );

    observer.observe(section); // Démarre l’observation

    return () => observer.disconnect(); // Nettoie l’observer au démontage
  }, [id]);

  return inView; // Renvoie un booléen : true si la section est visible
};
