import { appActions } from "./actions";

export const loginAction = (user) => {
  return {
    type: appActions.LOGIN,
    payload: user,
  };
};

export const logoutAction = () => {
  return {
    type: appActions.LOGOUT,
  };
};