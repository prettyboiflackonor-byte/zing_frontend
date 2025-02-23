import React from "react";
import { Outlet, Link } from "react-router-dom";
import logo from '../components/ZingLogo_smol2.jpg';
import home from '../pages/home.png';
import logout from'../pages/logout.png';
import messages from'../pages/message.png';
import upload from'../pages/upload.png';
import profile from'../pages/user.png';
import './Layout.css';

function Layout() {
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
        placeholder="Search on Zing..." 
        />
      </div>


      {/* Sidebar and Content */}
      <div className="main">
      <nav className="sidebar">
      <ul>
        <li><Link to="/feed"><img src={home} alt="home" className="nav-icon" />Feed</Link></li>
        <li><Link to="/profile"><img src={profile} alt="profile" className="nav-icon" /> Profile</Link></li>
        <li><Link to="/messages"><img src={messages} alt="messages" className="nav-icon" /> Messages</Link></li>
        <li><Link to="/uploads"><img src={upload} alt="upload" className="nav-icon" /> Upload</Link></li>
        <li><Link to="/login"><img src={logout} alt="logout" className="nav-icon" /> Log out</Link></li>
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
