import Categories from "./Categories";

function Navbar({ selectedCategory, onSelectCategory }) {
  return (
    <header className="navbar">
      <a className="brand" href="/" aria-label="DailyNews home">
        <span className="brand-mark">D</span>
        <span>DailyNews</span>
      </a>
      <Categories
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
    </header>
  );
}

export default Navbar;
