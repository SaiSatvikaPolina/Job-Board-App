import SearchBar from "./SearchBar";

function Hero({ searchTerm, setSearchTerm }) {
  return (
    <header className="hero">

      <h1>
        Find Your Dream Job
      </h1>

      <p>
        Discover opportunities from top companies and take the next step in your career.
      </p>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

    </header>
  );
}

export default Hero;