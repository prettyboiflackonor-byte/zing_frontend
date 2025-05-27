import React from "react";
import { Outlet, Link } from "react-router-dom";
import logo from '../components/ZingLogo_smol2.jpg';
import home from '../pages/home.png';
import logout from'../pages/logout.png';
import messages from'../pages/message.png';
import profile from'../pages/user.png';
import './Layout.css';

function Layout() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <div id="layout">
      {/* Topbar */}
      <div className="topbar">
        <div className="logo">
          <img src={logo} alt="Zing Logo"/>
        </div>

        <input 
          className="ZingSearch"
          type="text"
          placeholder="Søk..."
        />

        <ul className="navbar">
          <li><Link to="/feed">Hjem</Link></li>
          <li><Link to="/messages">Meldinger</Link></li>
          <li>
            <Link to="/profile">
              {user ? `${user.firstName} ` : "Profil"}
            </Link>
          </li>
          <li><Link to="/login">Logg ut</Link></li>
        </ul>
      </div>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;