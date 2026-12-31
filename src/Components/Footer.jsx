
import React from "react";
import { Link } from "react-router-dom";
import ".../Styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h2>CareerConnect</h2>

      <p>
        Find your dream job and build your future.
      </p>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Find Jobs</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>

      <p>
        © 2026 CareerConnect. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;
