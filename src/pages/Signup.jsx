import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import "./Auth.css";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, form.email, form.password);
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-wrapper">
      {/* Left: Signup Form */}
      <div className="login-form-container justify-content-center">
        <h2 className="text-black fw-bold mb-4">Create Account</h2>
        <form className="auth-form" onSubmit={handleSignup}>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="form-control mb-3"
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Your Email Id"
            value={form.email}
            onChange={handleChange}
            required
            className="form-control mb-3"
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Your Password"
            value={form.password}
            onChange={handleChange}
            required
            className="form-control mb-3"
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Your Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="form-control mb-3"
          />

          {error && <p className="text-danger">{error}</p>}

          <button type="submit" className="btn btn-primary w-100 mb-3">
            Create Account
          </button>

          <p className="text-center">
            Already have an account?{" "}
            <a href="/login" className="text-primary fw-semibold">
              Log In
            </a>
          </p>
        </form>
      </div>

      {/* Right: Image */}
      <div className="login-image-container">
        <img
          src="https://picsum.photos/seed/rko0Qcmc/1736/389"
          alt="Modern House"
          className="img-fluid login-image"
        />
      </div>
    </div>
  );
};

export default Signup;
