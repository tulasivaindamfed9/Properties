// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import Buy from "./components/Buy/Buy";
import Sell from "./components/Sell/Sell";
import Rent from "./components/Rent/Rent";
import AboutUs from "./components/AboutUs/AboutUs";
import ContactUs from "./components/ContactUs/ContactUs";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
// import HomePage from "./pages/HomePage";



function App() {
  return (
    <Router>
      {/*  Header stays on all pages */}
      <Header />

      {/*  Define routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
