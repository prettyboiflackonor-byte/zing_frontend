import React from "react"; // ren chat, fiks dette mannen. 
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  // Hent bruker fra localStorage
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Hvis bruker finnes, vis barna (beskyttede sider)
  if (user) {
    return children;
  }

  // Hvis ikke bruker er logget inn, send til login-siden
  return <Navigate to="/login" replace />;
}

export default PrivateRoute;
