import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import "./HomePage.css"; // external styling
import { fetchProperties } from "../Redux/propertySlice";

const HomePage = () => {
  const dispatch = useDispatch();
  const { properties, status } = useSelector((state) => state.properties);
  console.log("Properties from Redux:", properties);

  // Fetch property data when page loads
  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  return (
    <div
      className="homepage"
      style={{ marginLeft: "40px", marginRight: "40px" }}
    >
      {/* Hero Section */}
      <section className="hero-section text-white d-flex align-items-center justify-content-center position-relative">
        <div className="overlay"></div>

        {/* Hero Content */}
        <div className="hero-content text-center">
          <h1 className="fw-bold">Find Your Dream Home in One Click!</h1>
          <p className="lead">
            Discover, Buy or Rent verified properties with ease.
          </p>

          <div className="row justify-content-end align-items-center">
            {/* Search Bar - col-8 */}
            <div className="col-6">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-geo-alt"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search location..."
                  aria-label="Search location"
                />
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-search"></i>
                </span>
              </div>
            </div>

            {/* List Your Property Button - col-3 */}
            <div
              className="col-4 text-center bg-white "
              style={{ borderRadius: "0.5rem" }}
            >
              <button className="btn  w-100">List Your Property</button>
            </div>
          </div>
        </div>

        {/* Added: Search Filters at the bottom of the image */}

        <div
          className="search-filters position-absolute bottom-0 start-50 translate-middle-x bg-white p-3 rounded-top shadow d-flex justify-content-center"
          style={{ width: "92%", marginLeft: "auto", marginRight: "auto" }} // 👈 Added margin based on image
        >
          <select className="form-select me-2 w-auto">
            <option>For Rent</option>
            <option>For Sale</option>
          </select>
          <select className="form-select me-2 w-auto">
            <option>House</option>
            <option>Apartment</option>
          </select>
          <select className="form-select me-2 w-auto">
            <option>India</option>
            <option>USA</option>
          </select>
          <button className="btn btn-primary">Find Property</button>
        </div>
      </section>

      {/* what we do section */}

      <section className="container my-5">
        <h2 className="text-center mb-4">What We Do?</h2>
        <div className="row text-center">
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <div
                className="d-flex justify-content-center align-items-center mx-auto mb-2"
                style={{
                  backgroundColor: "#f0f0f0",
                  borderRadius: "50%",
                  width: "50px",
                  height: "50px",
                }}
              >
                <i className="bi bi-bar-chart-fill fs-4"></i>
              </div>
              <h5>Buy & Sell Properties</h5>
              <p>Helping you buy, sell, and rent with ease.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <div
                className="d-flex justify-content-center align-items-center mx-auto mb-2"
                style={{
                  backgroundColor: "#f0f0f0",
                  borderRadius: "50%",
                  width: "50px",
                  height: "50px",
                }}
              >
                <i className="bi bi-key fs-4"></i>
              </div>
              <h5>Find Rental Homes</h5>
              <p>Verified homes for a comfortable stay.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <div
                className="d-flex justify-content-center align-items-center mx-auto mb-2"
                style={{
                  backgroundColor: "#f0f0f0",
                  borderRadius: "50%",
                  width: "50px",
                  height: "50px",
                }}
              >
                <i className="bi bi-filetype-ai fs-4"></i>
              </div>
              <h5>Smart AI Property Search</h5>
              <p>Get personalized property recommendations.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 shadow-sm">
              <div
                className="d-flex justify-content-center align-items-center mx-auto mb-2"
                style={{
                  backgroundColor: "#f0f0f0",
                  borderRadius: "50%",
                  width: "50px",
                  height: "50px",
                }}
              >
                <i className="bi bi-lock fs-4"></i>
              </div>
              <h5>Safe & Secure Transactions</h5>
              <p>Experience hassle-free property deals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-4 mx-4">
          <h2 className="mb-0">Featured Properties</h2>
          <button className="btn btn-primary">View All Properties</button>
        </div>

        {status === "loading" && <p className="text-center">Loading...</p>}
        {status === "failed" && (
          <p className="text-center text-danger">Failed to load properties.</p>
        )}

        <div className="row">
          {properties.slice(0, 4).map((property) => (
            <div className="col-md-3 mb-4" key={property.id}>
              <div className="card shadow-sm h-100">
                <img
                  src={property.image}
                  className="card-img-top"
                  alt={property.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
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
        {status === "failed" && (
          <p className="text-center text-danger">Failed to load properties.</p>
        )}

        <div className="row">
          {properties.slice(5, 9).map((property) => (
            <div className="col-md-3 mb-4" key={property.id}>
              <div className="card shadow-sm h-100">
                {/* Image */}
                <img
                  src={property.image}
                  className="card-img-top"
                  alt={property.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />

                {/* Card Body */}

                <div
                  className="card-body d-flex justify-content-between"
                  style={{ backgroundColor: "lightgrey" }}
                >
                  {/* <h5 className="card-title">{property.title || "Property"}</h5> */}
                  <p className="card-text mb-1" style={{ fontSize: "1.5rem" }}>
                    <i className="bi bi-geo-alt-fill me-1 text-danger"></i>
                    NewYork, NY
                  </p>
                  <p
                    className="card-text mb-2 text-muted"
                    style={{ fontSize: "1.5rem" }}
                  >
                    <i className="bi bi-star-fill text-warning me-1"></i>
                    4.5/5
                  </p>
                  {/* <p className="fw-bold text-primary mb-0">${property.price || ""}</p> */}
                </div>

                {/* desc,button */}
                <div style={{ backgroundColor: "lightgrey" }}>
                  {/* Description */}
                  <p className="card-text mx-4" style={{ fontSize: "1.5rem" }}>
                    Spacious 3BR+ apartment in a prime location with modern
                    amenities.
                  </p>
                  <div className="d-flex justify-content-between mx-4 mb-2">
                    {/* Buy Now Button */}
                    <button
                      className="btn btn-success "
                      style={{ backgroundColor: "darkblue" }}
                    >
                      Buy Now
                    </button>
                    {/* Price */}
                    <p className="fw-bold  mb-2">${"450,000"}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Properties Available for Rent */}
      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-4 mx-4">
          <h2 className="mb-0">Best Properties Available for Rent</h2>
          <button className="btn btn-primary">View More Properties</button>
        </div>
        {status === "loading" && <p className="text-center">Loading...</p>}
        {status === "failed" && (
          <p className="text-center text-danger">Failed to load properties.</p>
        )}

        <div className="row">
          {properties.slice(25, 29).map((property) => (
            <div className="col-md-3 mb-4" key={property.id}>
              <div className="card shadow-sm">
                <img
                  src={property.image}
                  className="card-img-top"
                  alt={property.title}
                />
                <div
                  className="card-body d-flex justify-content-between"
                  style={{ backgroundColor: "lightgrey" }}
                >
                  {/* <h5 className="card-title">{property.title || "Property"}</h5> */}
                  <p className="card-text mb-1" style={{ fontSize: "1.5rem" }}>
                    <i className="bi bi-geo-alt-fill me-1 text-danger"></i>
                    NewYork, NY
                  </p>
                  <p
                    className="card-text mb-2 text-muted"
                    style={{ fontSize: "1.5rem" }}
                  >
                    <i className="bi bi-star-fill text-warning me-1"></i>
                    4.5/5
                  </p>
                  {/* <p className="fw-bold text-primary mb-0">${property.price || ""}</p> */}
                </div>

                {/* desc,button */}
                <div style={{ backgroundColor: "lightgrey" }}>
                  {/* Description */}
                  <p className="card-text mx-4" style={{ fontSize: "1.5rem" }}>
                    Spacious 3BR+ apartment in a prime location with modern
                    amenities.
                  </p>
                  <div className="d-flex justify-content-between mx-4 mb-2">
                    {/* Buy Now Button */}
                    <button
                      className="btn btn-success "
                      style={{ backgroundColor: "darkblue" }}
                    >
                      Buy Now
                    </button>
                    {/* Price */}
                    <p className="fw-bold  mb-2">${"450,000"}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* start your journey section */}
      <section className="container my-5">
        {/* Heading and Subheading */}
        <div className="text-start mb-4">
          <h2 className="text-primary fw-bold">Start Your Journey Today!</h2>
          <p className="text-muted">
            Create a profile in seconds and find your ideal home.
          </p>
        </div>

        {/* Form Section */}
        <form className="row justify-content-center g-3">
          {/* Name Input */}
          <div className="col-md-3">
            <input
              type="text"
              className="form-control form-control-lg shadow-sm"
              placeholder="Enter Your Name"
              required
            />
          </div>

          {/* User Type Dropdown */}
          <div className="col-md-3">
            <select className="form-select form-select-lg shadow-sm" required>
              <option value="">Select User Type</option>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
              <option value="agent">Agent</option>
            </select>
          </div>

          {/* Location Input */}
          <div className="col-md-3">
            <input
              type="text"
              className="form-control form-control-lg shadow-sm"
              placeholder="Enter Your Location"
              required
            />
          </div>

          {/* Continue Button */}
          <div className="col-md-3 text-center mt-3">
            <button
              type="submit"
              className="btn btn-primary px-5 py-2 rounded-pill shadow-sm"
            >
              Continue
            </button>
          </div>
        </form>
      </section>

      <section className="container my-5 mb-10">
  <div className="row align-items-center">
    {/* Left Column: Images */}
    
    <div className="col-md-6 mb-4 mb-md-0 position-relative">
  {/* First Image - Background */}
  <img
    src="https://picsum.photos/seed/rko0Qcmc/1736/389"
    alt="Modern Property 1"
    className="img-fluid rounded shadow-sm w-100"
    style={{
      width: "85%",           // 👈 Reduced width
      height: "300px",
      objectFit: "cover",
      marginLeft: "auto",
      marginRight: "auto",
      display: "block"
    }}
  />

  {/* Second Image - Overlapping */}
  <img
    src="https://picsum.photos/seed/4Xh2OkmJ/2929/2948"
    alt="Modern Property 2"
    className="img-fluid rounded shadow-lg position-absolute"
    style={{
      top: "60%",         // 👈 Push down to overlap
      left: "10%",        // 👈 Slight horizontal offset
      width: "80%",       // 👈 Smaller than full width
      height: "250px",
      objectFit: "cover",
      zIndex: 2,
      border: "4px solid white"
    }}
  />
</div>


    {/* Right Column: Text and Features */}
    <div className="col-md-6">
      <h2 className=" fw-bold mb-3"  style={{ color: "darkblue" }}>
        We Provide Latest Properties For Our Valuable Clients
      </h2>

      {/* Feature List */}
      <div className="mb-4">
        <div className="d-flex align-items-start mb-3">
          <i className="bi bi-wallet fs-3 text-dark me-3"></i>
          <div>
            <h5 className="fw-semibold mb-1" style={{ color: "darkblue" }}>Budget Friendly</h5>
            <p className="text-muted mb-0">
              Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed.
            </p>
          </div>
        </div>

        <div className="d-flex align-items-start mb-3">
          <i className="bi bi-people fs-3 text-dark me-3"></i>
          <div>
            <h5 className="fw-semibold mb-1" style={{ color: "darkblue" }}>Trusted By Thousand</h5>
            <p className="text-muted mb-0">
              Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed.
            </p>
          </div>
        </div>

        <div className="d-flex align-items-start">
          <i className="bi bi-geo fs-3 text-dark me-3"></i>
          <div>
            <h5 className="fw-semibold mb-1" style={{ color: "darkblue" }}>Prime Location</h5>
            <p className="text-muted mb-0">
              Lorem ipsum dolor sit amet consectetur. Venenatis sed ac aenean tempus. Lectus quis pretium varius iaculis sed.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Newsletter Section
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
      </section> */}

<section className=" text-white py-5"  style={{ backgroundColor: "darkblue" }}>
  <div className="container text-center">
    {/* Heading */}
    <h2 className="fw-bold mb-2">Get in Touch with Us</h2>
    <p className="text-light mb-4" style={{ fontSize: "1.5rem" }}>
      Subscribe now for exclusive property insights and deals!
    </p>

    {/* Email Subscription Form */}
    <form className="row justify-content-center g-2">
      <div className="col-md-4">
        <input
          type="email"
          className="form-control form-control-lg"
          placeholder="Enter your email"
          required
        />
      </div>
      <div className="col-md-auto">
        <button type="submit" className="btn btn-primary btn-lg px-4">
          Submit
        </button>
      </div>
    </form>
    <div className="container my-5"  style={{ backgroundColor: "darkblue" }}>
    {/* Navigation Links */}
    <div className="mb-3 text-white">
      <a href="#" className=" mx-3 text-decoration-none fw-semibold">
        For Sale
      </a>
      <a href="#" className=" mx-3 text-decoration-none fw-semibold">
        Rentals
      </a>
      <a href="#" className=" mx-3 text-decoration-none fw-semibold">
        New Projects
      </a>
      <a href="#" className=" mx-3 text-decoration-none fw-semibold">
        Property News
      </a>
    </div>

    {/* Logo and Copyright */}
    {/* <div className="text-muted small">
      <strong className="text-light">PropBot</strong> &nbsp;|&nbsp; ©2025 PropBot. All rights reserved.
    </div> */}
  </div>
  </div>
</section>



    
    </div>
  );
};

export default HomePage;
