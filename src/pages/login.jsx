import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/login.css";


const Login = () => { // useState som lagerer infoen fra login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const navigate = useNavigate();

  // Funksjon for å håndtere login
  const handleLogin = () => {
    if (loginEmail && loginPassword) {
      // Logger brukeren inn til siden 
      navigate("/feed");
    } else {
      alert("Please fill in both email and password."); // error handling hvis det ikke er noe i boksene (hardkodet)
    }
  };

  // Funksjon for å håndtere registrering
  const handleRegistration = (event) => {
    event.preventDefault();
    const firstName = event.target[0].value;
    const lastName = event.target[1].value;
    const email = event.target[2].value;
    const password = event.target[3].value;
    const rePassword = event.target[4].value;

    if (firstName && lastName && email && password && rePassword) {
      alert("Thank you for registering! Check your email to confirm.");
    } else {
      alert("Please fill out all required fields.");
    }
  };

  return (
    <div id="login">
      <header className="header">
        <img src={require('../assets/Images/logo.png')} alt="Zing Logo" />
        <div className="login-elements">
          <input
            type="text"
            placeholder="E-mail"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <button type="button" onClick={handleLogin}>
            Log in
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="image-container">
          <img
            className="tegning"
            src="https://www.govloop.com/wp-content/uploads/2015/02/email-social-sync.png"
            alt="Random bilde for nå"
          />
        </div>

        <div className="registration-form">
          <form onSubmit={handleRegistration}>
            <div className="name">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <input type="password" placeholder="Re-Password" />

            <div className="gender-selection">
              <label>Gender:</label>
              <label>
                <input type="radio" name="gender" value="male" /> Male
              </label>
              <label>
                <input type="radio" name="gender" value="female" /> Female
              </label>
              <label>
                <input type="radio" name="gender" value="other" /> Other
              </label>
            </div>

            <button type="submit">Create new account</button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Login;
