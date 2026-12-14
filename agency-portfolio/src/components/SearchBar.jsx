function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="project-search" className="sr-only">Search projects</label>
      <input
        id="project-search"
        type="text"
        placeholder="Search Projects"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;