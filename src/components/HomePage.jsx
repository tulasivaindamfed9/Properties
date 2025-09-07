// src/pages/HomePage.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

 import "./HomePage.css"; // external styling
import { fetchProperties } from "../Redux/propertySlice";

const HomePage = () => {
  const dispatch = useDispatch();
  const { properties, status } = useSelector(
    (state) => state.properties
  );
console.log("Properties from Redux:", properties);
  // Fetch property data when page loads
  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  return (
    <div className="homepage" style={{marginLeft:"40px", marginRight:"40px"}}>

      {/* Hero Section */}
      <section className="hero-section text-center text-white d-flex align-items-center justify-content-center">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1 className="fw-bold">
            Find Your Dream Home in One Click!
          </h1>
          <p className="lead">
            Discover, Buy or Rent verified properties with ease.
          </p>

          {/* Search Filters */}
          <div className="search-box bg-white p-3 rounded shadow d-inline-block">
            <select className="form-select me-2 d-inline-block w-auto">
              <option>For Rent</option>
              <option>For Sale</option>
            </select>
            <select className="form-select me-2 d-inline-block w-auto">
              <option>House</option>
              <option>Apartment</option>
            </select>
            <select className="form-select me-2 d-inline-block w-auto">
              <option>India</option>
              <option>USA</option>
            </select>
            <button className="btn btn-primary">Find Property</button>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="container my-5">
        <h2 className="text-center mb-4">What We Do?</h2>
        <div className="row text-center">
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <h5>Buy & Sell Properties</h5>
              <p>Helping you buy, sell, and rent with ease.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <h5>Find Rental Homes</h5>
              <p>Verified homes for a comfortable stay.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <h5>Smart AI Property Search</h5>
              <p>Get personalized property recommendations.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <h5>Safe & Secure Transactions</h5>
              <p>Experience hassle-free property deals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container my-5">
        {/* <h2 className="text-center mb-4">Featured Properties</h2> */}
        <div className="d-flex justify-content-between align-items-center mb-4 mx-4" >
    <h2 className="mb-0">Featured Properties</h2>
    <button className="btn btn-primary">View All Properties</button>
  </div>

        {status === "loading" && <p className="text-center">Loading...</p>}
        {status === "failed" && <p className="text-center text-danger">Failed to load properties.</p>}

        <div className="row">
          {properties.slice(0,3).map((property) => (
            <div className="col-md-4 mb-4" key={property.id}>
              <div className="card shadow-sm">
                <img
                  src={property.image}
                  className="card-img-top"
                  alt={property.title}
                />
                {/* <div className="card-body">
                  <h5>{property.title}</h5>
                  <p>{property.location}</p>
                  <p className="fw-bold">${property.price}</p>
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </section>

{/* Best Properties Available for Sale */}
<section className="container my-5">
<div className="d-flex justify-content-between align-items-center mb-4 mx-4">
    <h2 className="mb-0">Best Properties Available for Sale</h2>
    <button className="btn btn-primary">View More Properties</button>
  </div>
  {status === "loading" && <p className="text-center">Loading...</p>}
  {status === "failed" && <p className="text-center text-danger">Failed to load properties.</p>}

  <div className="row">
    {properties.slice(5, 9).map((property) => (
      <div className="col-md-3 mb-4" key={property.id}>
        <div className="card shadow-sm">
          <img
            src={property.image}
            className="card-img-top"
            alt={property.title}
          />
        
        </div>
      </div>
    ))}
  </div>
</section>

<section className="container my-5">
<div className="d-flex justify-content-between align-items-center mb-4 mx-4">
    <h2 className="mb-0">Best Properties Available for Rent</h2>
    <button className="btn btn-primary" >View More Properties</button>
  </div>
  {status === "loading" && <p className="text-center">Loading...</p>}
  {status === "failed" && <p className="text-center text-danger">Failed to load properties.</p>}

  <div className="row">
    {properties.slice(25, 29).map((property) => (
      <div className="col-md-3 mb-4" key={property.id}>
        <div className="card shadow-sm">
          <img
            src={property.image}
            className="card-img-top"
            alt={property.title}
          />
        
        </div>
      </div>
    ))}
  </div>
</section>


      {/* Newsletter Section */}
      <section className="newsletter-section bg-primary text-white py-5">
        <div className="container text-center">
          <h3>Subscribe to Our Newsletter</h3>
          <p>Stay updated with the latest property listings and offers.</p>
          <div className="d-flex justify-content-center">
            <input
              type="email"
              className="form-control w-50 me-2"
              placeholder="Enter your email"
            />
            <button className="btn btn-dark">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p>© 2025 PropiBot. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
