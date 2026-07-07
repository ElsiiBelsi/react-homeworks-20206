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
      const data = await getPopularMovies();

      let results = [];

      if (Array.isArray(data)) {
        results = data;
      } else {
        results = data.data.topMeterTitles.edges;
      }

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
          {movies.map((movie) => (
            <img
              key={movie.node.id}
              src={
                movie.node.primaryImage?.url ||
                "https://placehold.co/300x450?text=No+Image"
              }
              alt={movie.node.titleText?.text}
            />
          ))}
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