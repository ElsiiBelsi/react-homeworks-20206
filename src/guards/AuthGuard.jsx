import { Navigate } from "react-router-dom";
import { useAppContext } from "../context/AppContextProvider";
import routes from "../config/appRoutes";

const AuthGuard = ({ children }) => {
  const { state } = useAppContext();

  if (!state.userIsLoggedIn) {
    return <Navigate to={routes.signIn} />;
  }

  return children;
};

export default AuthGuard;