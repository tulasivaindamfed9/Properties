// src/components/Header.jsx
import React from "react";
import { NavLink } from "react-router-dom"; 

import "./Header.css";

const Header = () => {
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

            {/* Login/Register buttons */}
            <div>
              <NavLink to="/login" className="btn btn-primary me-2">
                Login
              </NavLink>
              <NavLink to="/signup" className="btn btn-outline-primary">
                Register
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
