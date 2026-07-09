import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!search.trim()) {
      onSearch("");
      return;
    }

    onSearch(search);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);

          if (e.target.value === "") {
            onSearch("");
          }
        }}
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;