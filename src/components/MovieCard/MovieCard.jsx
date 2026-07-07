import { useState } from "react";
import { Link } from "react-router-dom";
import { addFavoriteMovie } from "../../services/auth";

import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const [message, setMessage] = useState("");

  const item = movie.node;

  const image =
    item.primaryImage?.url ||
    item.image?.url ||
    "https://placehold.co/300x450?text=No+Image";

  const title = item.titleText?.text || item.originalTitleText?.text;
  const year = item.releaseYear?.year || "Unknown";

  const addToFavorites = () => {
    const result = addFavoriteMovie(item);

    setMessage(result.message);

    setTimeout(() => {
      setMessage("");
    }, 1500);
  };

  return (
    <div className="movie-card">
      <img src={image} alt={title} />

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