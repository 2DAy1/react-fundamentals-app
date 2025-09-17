import { login, createUser, getCurrentUser, logout } from "../../services";
import { setUserData, removeUserData } from "../slices/userSlice";

export const loginThunk = (userData) => {
  return async (dispatch) => {
    try {
      const response = await login(userData);
      localStorage.setItem("token", response.result);
      dispatch(
        setUserData({
          name: userData.name,
          email: userData.email,
          role: userData.role || "USER",
          token: response.result,
        })
      );
    } catch (error) {
      console.error("Error logging in:", error);
    }
  };
};

export const registerThunk = (userData) => {
  return async (dispatch) => {
    try {
      const response = await createUser(userData);
      localStorage.setItem("token", response.result);
      dispatch(
        setUserData({
          name: userData.name,
          email: userData.email,
          role: userData.role || "USER",
          token: response.result,
        })
      );
    } catch (error) {
      console.error("Error registering:", error);
    }
  };
};

export const getUserThunk = () => {
  return async (dispatch) => {
    try {
      const user = await getCurrentUser();
      dispatch(
        setUserData({
          name: user.result.name,
          email: user.result.email,
          role: user.result.role,
          token: localStorage.getItem("token"),
        })
      );
    } catch (error) {
      console.error("Error getting user:", error);
      localStorage.removeItem("token");
    }
  };
};

export const logoutThunk = () => {
  return async (dispatch) => {
    try {
      await logout();
      dispatch(removeUserData());
    } catch (error) {
      console.error("Error logging out:", error);
      dispatch(removeUserData());
    }
  };
};
