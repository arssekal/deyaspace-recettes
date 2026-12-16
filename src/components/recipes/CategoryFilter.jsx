const CATEGORIES = ["Toutes", "Entrée", "Plat", "Dessert"];

function CategoryFilter({ activeCategory, onChange }) {
  return (
    <div className="category-filter">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          type="button"
          className={
            "category-chip" + (activeCategory === cat ? " active" : "")
          }
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;