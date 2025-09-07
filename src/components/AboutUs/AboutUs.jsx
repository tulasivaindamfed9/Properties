import React from "react";
import "./AboutUs.css" // external styling

const AboutUs = () => {
  return (
    <section className="about-section container my-5">
      <div className="row align-items-center">
        {/* Left Side - Image */}
        <div className="col-md-6 mb-4">
          <img
            src="https://picsum.photos/seed/xGHa3a2tF/3343/2028"
            alt="About Us"
            className="about-image img-fluid rounded shadow"
          />
        </div>

        {/* Right Side - Content */}
        <div className="col-md-6">
          <h2 className="about-title mb-3">About Us</h2>
          <p className="about-lead">
            Welcome to <strong>DreamHomes</strong>, your trusted destination for
            buying, selling, and renting verified properties.
          </p>
          <p className="about-text">
            Our mission is to simplify your property search and connect you with
            the right home, whether you’re looking to buy, rent, or sell. We
            work with verified property listings, trusted owners, and provide
            complete transparency.
          </p>
          <ul className="about-list list-unstyled">
            <li> Wide range of properties for sale</li>
            <li> Hassle-free property rentals</li>
            <li> Easy property selling process</li>
            <li> Covering cities across India & beyond</li>
          </ul>
          <p className="about-text">
            At <strong>DreamHomes</strong>, we believe finding your dream home
            should be just a click away!
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
