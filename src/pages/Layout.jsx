import React from "react";
import { Outlet, Link } from "react-router-dom";
import logo from '../assets/Images/Zing_logo.png';


function Layout() {
  return (
    <>
    <header className="TopBar">
  <img src={logo} alt="Zing Logo" className="logo" />
  <h1>Zing</h1>
</header>
      <nav>
        <ul>
          <li><Link to="/feed">Feed</Link></li>
          <li><Link to="/profile">Profil</Link></li>
          <li><Link to="/messages">Messages</Link></li>
          <li><Link to="/uploads">Upload</Link></li>
          <li><Link to="/">Log out</Link></li>
        </ul>
      </nav>
      <main>
        <Outlet/>
      </main>
    </>
  );
}

export default Layout;
