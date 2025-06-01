import { useState } from "react";

// Définition du type des filtres appliqués dans le contexte du festival
export type FilterState = {
  zoneType: string[];   // Type de zone : scène, snack, toilettes...
  scene: string[];      // Noms des scènes : Valhalla, Midgard, etc.
  horaire: string[];    // Créneaux horaires : Matin, Soir, etc.
  categorie: string[];  // Catégories d’événements : concert, atelier...
};

// Valeur par défaut : aucun filtre appliqué
const defaultFilters: FilterState = {
  zoneType: [],
  scene: [],
  horaire: [],
  categorie: [],
};

// Hook personnalisé qui centralise la logique de gestion des filtres
export function useFestivalFilters() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters); // état local

  // Fonction pour activer/désactiver un filtre (toggle)
  const toggleFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const current = prev[key]; // récupère la liste actuelle
      const newValues = current.includes(value)
        ? current.filter((v) => v !== value) // si déjà présent : on le retire
        : [...current, value];              // sinon : on l’ajoute
      return { ...prev, [key]: newValues };
    });
  };

  // Fonction pour réinitialiser tous les filtres
  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  // On retourne l’état + les fonctions associées
  return { filters, toggleFilter, resetFilters };
}
