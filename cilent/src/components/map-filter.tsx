interface Props {
  filters: string[];
  onToggleFilter: (value: string) => void;
  categories: { label: string; value: string }[];
}

const CheckboxFilter = ({ filters, onToggleFilter, categories }: Props) => {
  return (
    <div className="flex flex-wrap gap-4 my-6 p-4 bg-brun-chene rounded-lg">
      {categories.map((cat) => (
        <label
          key={cat.value}
          className="flex items-center gap-2 text-sm font-medium text-white"
        >
          <input
            type="checkbox"
            checked={filters.includes(cat.value)}
            onChange={() => onToggleFilter(cat.value)}
            className="accent-cuivre"
          />
          {cat.label}
        </label>
      ))}
    </div>
  );
};

export default CheckboxFilter;
