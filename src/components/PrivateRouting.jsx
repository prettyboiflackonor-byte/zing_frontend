import React from "react"; 
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  // Hent bruker fra localStorage
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Hvis bruker finnes, vis alle andre sider (child)
  if (user) {
    return children;
  }

  // Hvis ikke bruker er logget inn, send til login-siden
  return <Navigate to="/login" replace />;
}

export default PrivateRoute;
