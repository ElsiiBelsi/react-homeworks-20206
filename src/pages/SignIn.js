import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import routes from "../config/appRoutes";
import { loginUser } from "../services/auth";
import { loginAction } from "../context/actionsCreators";
import { useAppContext } from "../context/AppContextProvider";

import "./Auth.css";

const SignIn = () => {
  const [user, setUser] = useState({
    userName: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();

  if (state.userIsLoggedIn) {
    return <Navigate to={routes.movies} />;
  }

  const userHandler = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const result = await loginUser(user);

    if (result.success) {
      dispatch(loginAction(result.user));
      navigate(routes.movies);
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Sign In</h2>

        <form onSubmit={submitHandler}>
          <input
            type="text"
            name="userName"
            placeholder="Enter your username"
            value={user.userName}
            onChange={userHandler}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={user.password}
            onChange={userHandler}
          />

          {message && <p className="auth-error">{message}</p>}

          <button type="submit">Sign In</button>
        </form>

        <p className="auth-link">
          Don't have an account? <Link to={routes.signUp}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;