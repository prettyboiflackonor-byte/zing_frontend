import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/login.css";

const Login = () => {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const navigate = useNavigate();

  // Login-funksjon
  const handleLogin = async () => {
    if (!loginEmail || !loginPassword) {
      alert("Please fill in both email and password.");
      return;
    }
  
    try {
      const response = await axios.post("http://localhost:8080/api/users/login", {
        email: loginEmail,
        password: loginPassword
      });

        // ✅ Lagre innlogget bruker i localStorage
      localStorage.setItem("loggedInUser", JSON.stringify(response.data));
  
      // Hvis login er OK, gå til feed
      console.log("Login OK:", response.data);
      navigate("/feed");
  
    } catch (error) {
      console.error("Login FEIL:", error.response?.data || error.message);
      alert("Login failed: " + (error.response?.data || "Unknown error"));
    }
  };

  // Registreringsfunksjon
  const handleRegistration = async (event) => {
    event.preventDefault();

    const form = event.target;
    const firstName = form.firstName.value;
    const lastName = form.lastName.value;
    const email = form.email.value;
    const password = form.password.value;
    const rePassword = form.rePassword.value;
    const gender = form.gender.value;

    if (!firstName || !lastName || !email || !password || !rePassword || !gender) {
      alert("Please fill out all required fields.");
      return;
    }

    if (password !== rePassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/users/register", {
        firstName,
        lastName,
        email,
        password,
        gender,
      });

      console.log(" Registration successful:", response.data);
      alert("Registration successful!");
    } catch (error) {
      console.error(" Registration failed:", error);
      const message =
        error?.response?.data?.message ||
        error?.response?.data ||
        "Unknown error";
      alert("Registration failed: " + message);
    }
  };

  return (
    <div id="login">
      <header className="header">
        <img src={require("../assets/Images/logo.png")} alt="Zing Logo" />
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
  <div className="form-wrapper">
    <div className="signup-form">
      <h2>Sign in</h2>
      <form onSubmit={handleRegistration}>
        <input type="email" name="email" placeholder="Email" />
        <input type="password" name="password" placeholder="Password" />
        <button type="submit">Sign in</button>
      </form>
    </div>

    <div className="divider">or</div>

    <div className="registration-form">
      <h2>Create Account</h2>
      <form onSubmit={handleRegistration}>
        <div className="name">
          <input type="text" name="firstName" placeholder="First name" />
          <input type="text" name="lastName" placeholder="Last name" />
        </div>
        <input type="email" name="email" placeholder="Email" />
        <input type="password" name="password" placeholder="Password" />
        <input type="password" name="rePassword" placeholder="Re-Password" />

        <div className="gender-selection">
          <label>Gender:</label>
          <label>
            <input type="radio" name="gender" value="Male" /> Male
          </label>
          <label>
            <input type="radio" name="gender" value="Female" /> Female
          </label>
          <label>
            <input type="radio" name="gender" value="Other" /> Other
          </label>
        </div>

        <button type="submit">Create new account</button>
      </form>
    </div>
  </div>
</main>
    </div>
  );
};

export default Login;
