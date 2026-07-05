import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import routes from "../../config/appRoutes";
import "./Navbar.css";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const theme = localStorage.getItem("theme");

    if (theme === "light") {
      document.body.classList.add("light-mode");
      setDark(false);
    } else {
      document.body.classList.remove("light-mode");
      setDark(true);
    }
  }, []);

  function changeTheme() {
    if (dark) {
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  }

  function logout() {
    localStorage.removeItem("user");
    window.location.reload();
  }

  return (
    <header className="navbar">
      <Link className="logo" to={routes.home}>
        🎬 MovieHub
      </Link>

      <nav>
        <Link to={routes.home}>Home</Link>
        <Link to={routes.movies}>Movies</Link>
        <Link to={routes.favorites}>Favorites</Link>
      </nav>

      <div className="buttons">
        <button className="theme-icon" onClick={changeTheme}>
          {dark ? "☀️" : "🌙"}
        </button>

        {user ? (
          <>
           <span>Hello, {user.name || "User"}</span>
           
            <button onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to={routes.signIn}>
              <button>Sign In</button>
            </Link>

            <Link to={routes.signUp}>
              <button>Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;