import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/api";

import MovieCard from "../components/MovieCard/MovieCard";
import SearchBar from "../components/SearchBar/SearchBar";

import "./Movies.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [allMovies, setAllMovies] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    loadMovies();
  }, []);

  async function loadMovies() {
    try {
      const data = await getPopularMovies();
      const results = data.data.topMeterTitles.edges;

      setMovies(results);
      setAllMovies(results);
    } catch (error) {
      console.log(error);
    }
  }

  function handleSearch(movieName) {
    setSearchText(movieName);

    if (!movieName.trim()) {
      setMovies(allMovies);
      return;
    }

    const filteredMovies = allMovies.filter((movie) => {
      const title = movie.node?.titleText?.text || "";

      return title.toLowerCase().includes(movieName.toLowerCase());
    });

    setMovies(filteredMovies);
  }

  return (
    <div className="movies-page">
      <h1>
        {searchText ? `Search results for: ${searchText}` : "Movies"}
      </h1>

      <SearchBar onSearch={handleSearch} />

      {movies.length === 0 ? (
        <p className="not-found">No movies found</p>
      ) : (
        <div className="movies-grid">
          {movies.map((movie, index) => (
            <MovieCard
              key={movie.node?.id || index}
              movie={movie}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Movies;