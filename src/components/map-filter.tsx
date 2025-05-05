import { useFestivalFilters } from "../hook/useFestivalFilters";

const categories = [
  { label: "Entrées", value: "entree" },
  { label: "Scènes", value: "scene" },
  { label: "Toilettes", value: "toilette" },
  { label: "Snacks", value: "snack" },
  { label: "Enfants", value: "kids" },
  { label: "Souvenirs", value: "souvenir" },
];

const CheckboxFilter = () => {
  const { filters, toggleFilter } = useFestivalFilters();

  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {categories.map((cat) => (
        <label key={cat.value} className="flex items-center gap-2 text-sm font-medium text-white">
          <input
            type="checkbox"
            checked={filters.zoneType.includes(cat.value)}
            onChange={() => toggleFilter("zoneType", cat.value)}
            className="accent-cuivre"
          />
          {cat.label}
        </label>
      ))}
    </div>
  );
};

export default CheckboxFilter;
