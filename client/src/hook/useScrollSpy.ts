import { useState, useEffect } from "react";

// Hook qui retourne l’ID de la section actuellement visible dans le viewport
// Très utile pour surligner le lien actif dans une barre de navigation
const useScrollSpy = (sectionIds: string[], offset = 0) => {
  const [activeId, setActiveId] = useState<string | null>(null); // Stocke l’ID actif

  useEffect(() => {
    const observers: IntersectionObserver[] = []; // Liste des observers pour les nettoyer ensuite

    // Pour chaque section, on crée un IntersectionObserver
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return; // Si l'élément n'existe pas, on passe

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id); // Quand une section entre dans le viewport, on la marque active
          }
        },
        {
          rootMargin: `-${offset}px 0px -70% 0px`, // Permet d’anticiper le déclenchement en ajustant les marges
          threshold: 0.1, // Se déclenche dès que 10 % de la section est visible
        }
      );

      observer.observe(element); // Observe l’élément
      observers.push(observer); // On garde une référence pour le nettoyage
    });

    // Nettoyage des observers à la fin
    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds, offset]);

  return activeId; // Retourne l'ID de la section visible
};

export default useScrollSpy;
