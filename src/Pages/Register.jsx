
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ".../Styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "seeker"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const email = form.email.trim().toLowerCase();

    const exists = users.some(
      (user) => user.email.toLowerCase() === email
    );

    if (exists) {
      alert("Email already registered. Please Login.");
      navigate("/login");
      return;
    }

    const newUser = {
      ...form,
      name: form.name.trim(),
      email
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful! Please Login.");

    navigate("/login", { replace: true });
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>

        <h1>Create Account</h1>
        <p>Join CareerConnect today.</p>

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Minimum 6 characters"
          value={form.password}
          onChange={handleChange}
          minLength={6}
          required
        />

        <label>Register As</label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="seeker">Job Seeker</option>
          <option value="recruiter">Recruiter</option>
        </select>

        <button type="submit" className="primary-btn">
          Register
        </button>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

      </form>
    </div>
  );
}

export default Register;

