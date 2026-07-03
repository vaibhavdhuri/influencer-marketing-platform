import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  const token = localStorage.getItem("token");

  // if not logged in → redirect to login
  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  // otherwise show the protected page
  return children;
};

export default ProtectedRoute;
