import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./Layout.css";
import logo from '../assets/Images/Zing_logo.png';


function Layout() {
  return (

    <div className="layout">
    {/* Topbar */}
      <div className="topbar">
        <div className="logo">
          <img src={logo} alt="Zing Logo" />
        </div>
        <div className="title">Zing</div>
      </div>


      {/* Sidebar and Content */}
      <div className="main">
        <nav className="sidebar">
          <ul>
            <li><Link to="/feed">Feed</Link></li>
            <li><Link to="/profile">Profil</Link></li>
            <li><Link to="/messages">Messages</Link></li>
            <li><Link to="/uploads">Upload</Link></li>
            <li><Link to="/login">Log out</Link></li>
          </ul>
        </nav>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  ); 
}

export default Layout;