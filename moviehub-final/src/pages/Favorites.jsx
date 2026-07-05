import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard/MovieCard";
import "./Movies.css";

function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const favMovies = JSON.parse(localStorage.getItem("favorites")) || [];
    setMovies(favMovies);
  }, []);

  function removeFavorite(id) {
    const updatedMovies = movies.filter(
      (movie) => movie.node?.id !== id
    );

    setMovies(updatedMovies);
    localStorage.setItem("favorites", JSON.stringify(updatedMovies));
  }

  return (
    <div className="movies-page">
      <h1>Favorites</h1>

      {movies.length === 0 ? (
        <p className="not-found">No favorite movies yet</p>
      ) : (
        <div className="favorites-grid">
          {movies.map((movie, index) => (
            <div className="favorite-item" key={movie.node?.id || index}>
              <MovieCard movie={movie} />

              <button
                className="remove-btn"
                onClick={() => removeFavorite(movie.node?.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;