import routes from "./appRoutes";
import AuthGuard from "../guards/AuthGuard";

import Home from "../pages/Home";
import Movies from "../pages/Movies";
import MovieDetails from "../pages/MovieDetails";
import Favorites from "../pages/Favorites";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";

const routesConfig = [
  { path: routes.home, component: Home },
  { path: routes.movies, component: Movies, guard: AuthGuard },
  { path: routes.movieDetails, component: MovieDetails, guard: AuthGuard },
  { path: routes.favorites, component: Favorites, guard: AuthGuard },
  { path: routes.signIn, component: SignIn },
  { path: routes.signUp, component: SignUp },
];

export default routesConfig;