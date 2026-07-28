function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-box">

      <input
        type="text"
        placeholder="Search jobs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button>
        Search
      </button>

    </div>
  );
}

export default SearchBar;