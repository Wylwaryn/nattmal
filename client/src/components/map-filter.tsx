// Composant CheckboxFilter : permet d’afficher une série de cases à cocher dynamiques pour filtrer des éléments par catégories

interface Props {
  filters: string[]; // Liste des filtres actuellement actifs (ex : ["Concert", "DJ Set"])
  onToggleFilter: (value: string) => void; // Fonction appelée à chaque (dé)cochage d’un filtre
  categories: { label: string; value: string }[]; // Liste des catégories à afficher (label à afficher, valeur à transmettre)
}

const CheckboxFilter = ({ filters, onToggleFilter, categories }: Props) => {
  return (
    <div className="flex flex-wrap gap-4 my-8 p-4 bg-brun-chene rounded-lg">
      {/* Pour chaque catégorie, on affiche un champ checkbox lié à la valeur */}
      {categories.map((cat) => (
        <label
          key={cat.value}
          className="flex items-center gap-2 text-sm font-medium text-white"
        >
          <input
            type="checkbox"
            checked={filters.includes(cat.value)} // La checkbox est cochée si le filtre est actif
            onChange={() => onToggleFilter(cat.value)} // Coche/décoche => appel de la fonction
            className="accent-cuivre" // Style personnalisé (tailwind accent)
          />
          {cat.label}
        </label>
      ))}
    </div>
  );
};

export default CheckboxFilter;
