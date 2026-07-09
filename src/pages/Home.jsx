import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import routes from "../config/appRoutes";
import { getPopularMovies } from "../services/api";

import "./Home.css";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    loadMovies();
  }, []);

  async function loadMovies() {
    try {
      const results = await getPopularMovies();
      setMovies(results.slice(0, 4));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="home-page">
      <section className="landing">
        <div className="landing-text">
          <h1>MovieHub</h1>

          <p>Discover movies and save your favorites</p>

          <Link to={routes.movies}>
            <button className="landing-btn">Explore Movies</button>
          </Link>
        </div>

        <div className="landing-posters">
          {movies.map((movie, index) => {
            const title =
              movie.node?.titleText?.text ||
              movie.node?.originalTitleText?.text ||
              "Movie";

            const placeholder = `https://placehold.co/300x450/1f1f1f/d4a15a?text=${encodeURIComponent(
              title
            )}`;

            return (
              <img
                key={movie.node?.id || index}
                src={movie.node?.primaryImage?.url || placeholder}
                alt={title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = placeholder;
                }}
              />
            );
          })}
        </div>
      </section>

      <section className="home-categories">
        <div className="home-card">
          <h3>🎬 Popular Movies</h3>
          <p>Browse popular movie titles.</p>
        </div>

        <div className="home-card">
          <h3>🔍 Search</h3>
          <p>Find movies by their name.</p>
        </div>

        <div className="home-card">
          <h3>⭐ Favorites</h3>
          <p>Save movies and check them later.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;