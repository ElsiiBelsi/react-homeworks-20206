import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import routes from "../../config/appRoutes";
import { useAppContext } from "../../context/AppContextProvider";
import { logoutAction } from "../../context/actionsCreators";
import { logoutUser } from "../../services/auth";

import "./Navbar.css";

function Navbar() {
  const [dark, setDark] = useState(true);

  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    const theme = localStorage.getItem("theme");

    if (theme === "light") {
      document.body.classList.add("light-mode");
      setDark(false);
    }
  }, []);

  const changeTheme = () => {
    if (dark) {
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  const logout = () => {
    logoutUser();
    dispatch(logoutAction());
    navigate(routes.signIn);
  };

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
        <button onClick={changeTheme}>{dark ? "Light" : "Dark"}</button>

        {state.userIsLoggedIn ? (
          <>
            <span>{state.user.name}</span>
            <button onClick={logout}>Logout</button>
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