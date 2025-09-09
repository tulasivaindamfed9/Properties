import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import "./Auth.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      const user = userCredential.user;

      localStorage.setItem("user", JSON.stringify(user));
      alert("Login successful!");
      navigate("/");
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="login-wrapper">
      {/* Left: Form */}
      <div className="login-form-container">
        <h2 className="text-black fw-bold mb-4 justify-content-center">Log In</h2>
        <form className="auth-form" onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="form-control mb-3"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="form-control mb-2"
          />

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="rememberMe" />
              <label className="form-check-label" htmlFor="rememberMe">Remember Me</label>
            </div>
            <a href="#" className="text-decoration-none text-primary">Forgot Password?</a>
          </div>

          {error && <p className="text-danger">{error}</p>}

          <button type="submit" className="btn btn-primary w-100 mb-3">
            Log In
          </button>

          {/* Social Login Buttons */}
          <div className="social-login-buttons mb-3">
            <button className="btn btn-outline-dark w-100 mb-2">
              <i className="bi bi-apple me-2"></i> Continue with Apple
            </button>
            <button className="btn btn-outline-primary w-100 mb-2">
              <i className="bi bi-facebook me-2"></i> Continue with Facebook
            </button>
            <button className="btn btn-outline-danger w-100">
              <i className="bi bi-google me-2"></i> Continue with Google
            </button>
          </div>

          <p className="text-center mt-3">
            Don't have an account? <a href="#" className="text-primary fw-semibold">Create One</a>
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

export default Login;
