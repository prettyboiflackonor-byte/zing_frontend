import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "0000") {
      navigate("/feed"); // Navigerer til feed-siden
    } else {
      setErrorMessage("Feil brukernavn eller passord");
    }
  };

  return (
    <div className="login-container">
      <h2>Logg inn</h2>
      <input
        type="text"
        placeholder="Brukernavn"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="input-field"
      />
      <input
        type="password"
        placeholder="Passord"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input-field"
      />
      <button className="login-button" onClick={handleLogin}>
        Logg inn
      </button>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  );
}

export default Login;
