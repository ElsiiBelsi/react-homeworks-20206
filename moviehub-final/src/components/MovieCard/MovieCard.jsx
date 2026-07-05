import { useState } from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie }) {
  const [message, setMessage] = useState("");

  const item = movie.node;

  const image =
    item.primaryImage?.url ||
    item.image?.url ||
    "https://placehold.co/300x450?text=No+Image";

  const title =
    item.titleText?.text ||
    item.originalTitleText?.text ||
    item.titleNameText;

  const year =
    item.releaseYear?.year ||
    "Unknown";

  function addFavorite() {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.find(
      (fav) => fav.node?.id === item.id
    );

    if (!exists) {
      favorites.push({ node: item });

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      );

      setMessage("✓ Added to Favorites");
    } else {
      setMessage("Already in Favorites");
    }

    setTimeout(() => {
      setMessage("");
    }, 2000);
  }

  return (
    <div className="movie-card">
      <img src={image} alt={title} />

      <div className="movie-info">
        <h3>{title}</h3>

        <p>{year}</p>

        <Link
          to={`/movie/${item.id}`}
          state={{ movie: item }}
        >
          <button>View Details</button>
        </Link>

        <button onClick={addFavorite}>
          Add to Favorites
        </button>

        {message && (
          <div className="toast">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieCard;