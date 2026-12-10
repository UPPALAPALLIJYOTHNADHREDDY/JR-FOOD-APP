export default function FilterBar({ filters, onToggle, sortBy, onSortChange }) {
  const chips = [
    { key: "topRated", label: "Rating 4.0+" },
    { key: "pureVeg", label: "Pure veg" },
    { key: "fast", label: "Under 30 min" },
  ];

  return (
    <div className="filter-bar">
      <div className="chips">
        {chips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            className={`chip ${filters[chip.key] ? "chip-on" : ""}`}
            aria-pressed={filters[chip.key]}
            onClick={() => onToggle(chip.key)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <label className="sort">
        <span>Sort by</span>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="relevance">Relevance</option>
          <option value="rating">Rating: high to low</option>
          <option value="time">Delivery time</option>
          <option value="price">Cost: low to high</option>
        </select>
      </label>
    </div>
  );
}
