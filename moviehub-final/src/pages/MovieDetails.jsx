import { useLocation } from "react-router-dom";
import "./MovieDetails.css";

function MovieDetails() {
  const location = useLocation();
  const movie = location.state?.movie;

  if (!movie) {
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        Movie not found
      </h2>
    );
  }

  const image =
    movie.primaryImage?.url ||
    movie.image?.url ||
    "https://placehold.co/300x450?text=No+Image";

  const title =
    movie.titleText?.text ||
    movie.originalTitleText?.text ||
    movie.titleNameText ||
    "No Title";

  const originalTitle =
    movie.originalTitleText?.text ||
    title;

  const year =
    movie.releaseYear?.year ||
    "Unknown";

  const type =
    movie.titleType?.text ||
    movie.titleType?.id ||
    "Movie";

  return (
    <div className="details">
      <img src={image} alt={title} />

      <div className="details-info">
        <h1>{title}</h1>

        <h3>{year}</h3>

        <p>
          <strong>Original title:</strong> {originalTitle}
        </p>

        <p>
          <strong>Type:</strong> {type}
        </p>

        <p>
          <strong>IMDb ID:</strong> {movie.id}
        </p>

        <button onClick={() => window.history.back()}>
          Go Back
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;