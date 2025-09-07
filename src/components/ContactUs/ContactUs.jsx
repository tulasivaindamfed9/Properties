import React from "react";
import "./ContactUs.css"; // external styling

const ContactUs = () => {
  return (
    <section className="contact-section container my-5">
      <div className="row">
        {/* Left Side - Contact Info */}
        <div className="col-md-6 mb-4">
          <h2 className="contact-title mb-3">Get in Touch</h2>
          <p className="contact-text">
            Have questions about buying, selling, or renting a property?
            We’d love to hear from you! Reach out using the form or details
            below.
          </p>
          <ul className="list-unstyled contact-info">
            <li><strong>📍 Address:</strong> 123 DreamHomes Street, Chennai, India</li>
            <li><strong>📞 Phone:</strong> +91 98765 43210</li>
            <li><strong>✉️ Email:</strong> support@dreamhomes.com</li>
          </ul>
        </div>

        {/* Right Side - Contact Form */}
        <div className="col-md-6">
          <div className="card shadow-sm p-4">
            <h4 className="mb-3">Send Us a Message</h4>
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Your Name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Your Email" />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write your message..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
