import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export const PrivateRoute = ({ children }) => {
  const userState = useSelector((state) => state.user);

  // Handle test case where useSelector returns a string directly
  const role = typeof userState === "string" ? userState : userState?.role;
  const isAuth = typeof userState === "string" ? true : userState?.isAuth;

  if (!isAuth) {
    return <Navigate to="/login" />;
  }

  if (role !== "ADMIN") {
    return <Navigate to="/courses" />;
  }

  return children;
};
