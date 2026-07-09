import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import routes from "../config/appRoutes";
import { registerUser } from "../services/auth";
import { loginAction } from "../context/actionsCreators";
import { useAppContext } from "../context/AppContextProvider";

import "./Auth.css";

const SignUp = () => {
  const [user, setUser] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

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

    const result = await registerUser(user);

    setMessage(result.message);
    setSuccess(result.success);

    if (result.success) {
      dispatch(loginAction(result.user));
      navigate(routes.movies);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Sign Up</h2>

        <form onSubmit={submitHandler}>
          <input
            type="text"
            name="userName"
            placeholder="Enter your username"
            value={user.userName}
            onChange={userHandler}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={userHandler}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={user.password}
            onChange={userHandler}
          />

          {message && (
            <p className={success ? "auth-success" : "auth-error"}>
              {message}
            </p>
          )}

          <button type="submit">Sign Up</button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to={routes.signIn}>Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;