import { useState } from "react";
import { Link } from "react-router-dom";
import { addFavoriteMovie } from "../../services/auth";

import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const [message, setMessage] = useState("");

  const item = movie.node;

  const title =
    item.titleText?.text ||
    item.originalTitleText?.text ||
    "Unknown title";

  const year = item.releaseYear?.year || "Unknown";

  const placeholder = `https://placehold.co/300x450/1f1f1f/d4a15a?text=${encodeURIComponent(
    title
  )}`;

  const image = item.primaryImage?.url || placeholder;

  const addToFavorites = () => {
    const result = addFavoriteMovie(item);

    setMessage(result.message);

    setTimeout(() => {
      setMessage("");
    }, 1500);
  };

  return (
    <div className="movie-card">
      <img
        src={image}
        alt={title}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = placeholder;
        }}
      />

      <div className="movie-info">
        <h3>{title}</h3>
        <p>{year}</p>

        <Link to={`/movie/${item.id}`} state={{ movie: item }}>
          <button>View Details</button>
        </Link>

        <button onClick={addToFavorites}>Add to Favorites</button>

        {message && <p className="toast">{message}</p>}
      </div>
    </div>
  );
};

export default MovieCard;