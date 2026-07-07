import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard/MovieCard";
import { getFavoriteMovies, removeFavoriteMovie } from "../services/auth";

import "./Movies.css";

const Favorites = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const favoriteMovies = getFavoriteMovies();
    setMovies(favoriteMovies);
  }, []);

  const deleteMovie = (id) => {
    const result = removeFavoriteMovie(id);
    setMovies(result);
  };

  return (
    <div className="movies-page">
      <h1>Favorites</h1>

      {movies.length === 0 ? (
        <p className="not-found">No favorite movies</p>
      ) : (
        <div className="favorites-grid">
          {movies.map((movie) => (
            <div className="favorite-item" key={movie.node.id}>
              <MovieCard movie={movie} />

              <button
                className="remove-btn"
                onClick={() => deleteMovie(movie.node.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;