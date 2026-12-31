
import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";

import { useAuth } from ".../Context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  const handleSubmit = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
    );

    if (!foundUser) {
      alert("Invalid email or password. Please register first.");
      return;
    }

    login(foundUser);

    alert("Login Successful!");

    navigate("/", { replace: true });
  };

  if (users.length === 0) {
    return <Navigate to="/register" replace />;
  }

  return (
    <div className="auth-page">

      <form className="auth-card" onSubmit={handleSubmit}>

        <h1>Welcome Back!</h1>
        <p>Login to your CareerConnect account.</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="primary-btn">
          Login
        </button>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </form>

    </div>
  );
}

export default Login;



