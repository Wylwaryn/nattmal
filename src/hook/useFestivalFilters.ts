import { useState } from "react";

export type FilterState = {
  zoneType: string[];     // ex: "scene", "toilettes", "snack"
  scene: string[];        // noms des scènes (Valhalla, Midgard...)
  horaire: string[];      // ex: "Matin", "Après-midi", "Soir"
  categorie: string[];    // ateliers, concerts, etc.
};

const defaultFilters: FilterState = {
  zoneType: [],
  scene: [],
  horaire: [],
  categorie: [],
};

export function useFestivalFilters() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const toggleFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const current = prev[key];
      const newValues = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [key]: newValues };
    });
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return { filters, toggleFilter, resetFilters };
}
