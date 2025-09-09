// src/components/Header.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom"; 

import "./Header.css";

const Header = () => { const [activeTab, setActiveTab] = useState("login");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };



  return (
    <header className="header shadow-sm">
      <nav className="navbar navbar-expand-lg navbar-light bg-white">
        <div className="container">
          {/* Logo */}
          <NavLink to="/" className="navbar-brand fw-bold fs-4">
         
            <i className="bi bi-house-door-fill me-2 home-icon"></i>
            PropiBot
          </NavLink>

          {/* Toggle button for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu items */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <NavLink to="/" className="nav-link">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/buy" className="nav-link">
                  Buy
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/rent" className="nav-link">
                  Rent
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/sell" className="nav-link">
                  Sell
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link">
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link">
                  Contact Us
                </NavLink>
              </li>
            </ul>

          

  {/* Combined Login / Register button with two clickable areas */}
  <div
  className="d-flex align-items-center justify-content-center p-0"
  style={{
    backgroundColor: "darkblue",
    borderRadius: "2rem",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    padding: "0.5rem 1rem",
  }}
>
  <NavLink
    to="/login"
    className="btn text-white fw-semibold px-4 py-2"
    style={{
      background: "none",
      border: "none",
      color: "white",
      textDecoration: "none",
      fontSize: "1.2rem", // Increased font size
    }}
    onClick={() => handleTabClick("login")}
  >
    <span
      style={{
        borderBottom: activeTab === "login" ? "2px solid #fff" : "none",
        // paddingBottom: "2px",
      }}
    >
      Login
    </span>
  </NavLink>

  {/* Slash separator */}
  <span style={{ color: "white", fontSize: "1.2rem" }}>/</span>

  <NavLink
    to="/signup"
    className="btn text-white fw-semibold px-4 py-2"
    style={{
      background: "none",
      border: "none",
      color: "white",
      textDecoration: "none",
      fontSize: "1.2rem", // Increased font size
    }}
    onClick={() => handleTabClick("register")}
  >
    <span
      style={{
        borderBottom: activeTab === "register" ? "2px solid #fff" : "none",
        // paddingBottom: "2px",
      }}
    >
      Register
    </span>
  </NavLink>
</div>


          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
