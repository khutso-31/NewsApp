function SearchBar({ search, setSearch, onSearch }) {
  return (
    <form className="search-bar" onSubmit={onSearch}>
      <input
        type="search"
        placeholder="Search a topic or keyword..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label="Search news"
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
