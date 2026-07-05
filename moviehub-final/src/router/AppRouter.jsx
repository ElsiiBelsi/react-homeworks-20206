import { Routes, Route } from "react-router-dom";

import routes from "../config/appRoutes";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import ProtectedRoute from "../components/ProtectedRoute";

import Home from "../pages/Home";
import Movies from "../pages/Movies";
import MovieDetails from "../pages/MovieDetails";
import Favorites from "../pages/Favorites";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";

function AppRouter() {
  function register(name, email, password) {
    const user = {
      name: name,
      email: email,
      password: password,
    };

    localStorage.setItem("registeredUser", JSON.stringify(user));

    return true;
  }

  function login(email, password) {
    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (
      registeredUser &&
      registeredUser.email === email &&
      registeredUser.password === password
    ) {
      localStorage.setItem("user", JSON.stringify(registeredUser));
      return true;
    }

    return false;
  }

  return (
    <>
      <Navbar />

      <Routes>
        <Route path={routes.home} element={<Home />} />

        <Route
          path={routes.movies}
          element={
            <ProtectedRoute>
              <Movies />
            </ProtectedRoute>
          }
        />

        <Route
          path={routes.movieDetails}
          element={
            <ProtectedRoute>
              <MovieDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path={routes.favorites}
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />

        <Route path={routes.signIn} element={<SignIn login={login} />} />
        <Route path={routes.signUp} element={<SignUp register={register} />} />
      </Routes>

      <Footer />
    </>
  );
}

export default AppRouter;