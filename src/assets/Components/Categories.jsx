const categories = [
  "general",
  "business",
  "technology",
  "sports",
  "entertainment",
  "health",
  "science",
];

function Categories({ selectedCategory, onSelectCategory }) {
  return (
    <nav className="categories" aria-label="News categories">
      {categories.map((category) => (
        <button
          key={category}
          className={`category-button ${selectedCategory === category ? "selected" : ""}`}
          type="button"
          onClick={() => onSelectCategory(category)}
          aria-pressed={selectedCategory === category}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}

export default Categories;
