import React from "react";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

export default function Login() {
  return (
    <div className="auth-page">
      <div className="auth-container">
        
        <h2>Login</h2>
        <form className="auth-form">
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
        <div className="auth-footer">
          Don't have an account? <Link to="/register">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
