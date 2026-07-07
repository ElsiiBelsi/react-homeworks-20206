import { appActions } from "./actions";
import { getCurrentUser } from "../services/auth";

const user = getCurrentUser();

export const initialState = {
  user: user,
  userIsLoggedIn: user ? true : false,
};

export const reducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case appActions.LOGIN:
      return {
        ...state,
        user: payload,
        userIsLoggedIn: true,
      };

    case appActions.LOGOUT:
      return {
        ...state,
        user: null,
        userIsLoggedIn: false,
      };

    default:
      return state;
  }
};