import React from "react";
import "../assets/login.css";


const Login = () => {
  return (
    <div id="login">
      <header className="header">
      <img src={require('../assets/Images/logo.png')} alt="Zing Logo" />
        <div className="login-elements">
          <input type="text" placeholder="E-mail" />
          <input type="password" placeholder="Password" />
          <button type="button">Log in</button>
        </div>
      </header>

      <main className="main-content">
        {/* Bilde container (nå til venstre) */}
        <div className="image-container">
        <img className="tegning" src="https://www.govloop.com/wp-content/uploads/2015/02/email-social-sync.png" alt="Random bilde for nå" />
        </div>
        {/* Registreringsform (nå på høyre side) */}
        <div className="registration-form">
          <form action="registration">
            <div className="name">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <input type="password" placeholder="Re-Password" />

            {/* Gender radioknapper */}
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
