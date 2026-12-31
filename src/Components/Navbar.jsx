
// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaBriefcase } from "react-icons/fa";

// import { useAuth } from ".../Context/AuthContext";

// function Navbar() {

//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   return (
//     <nav className="navbar">

//       <Link to="/" className="logo">
//         <FaBriefcase />
//         CareerConnect
//       </Link>

//       <div className="nav-links">

//         <Link to="/">Home</Link>
//         <Link to="/jobs">Find Jobs</Link>

//         {user ? (
//           <>
//             <Link to="/dashboard">Dashboard</Link>
//             <Link to="/profile">Profile</Link>

//             <button
//               className="nav-btn"
//               onClick={handleLogout}
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>

//             <Link to="/register" className="register-btn">
//               Register
//             </Link>
//           </>
//         )}

//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  FaBriefcase,
  FaHome,
  FaSearch,
  FaThLarge,
  FaUserCircle,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaArrowRight
} from "react-icons/fa";

import { useAuth } from ".../Context/AuthContext";
import ".../Styles/Navbar.css";

function Navbar() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/register");
  };

  const navClass = ({ isActive }) =>
    `cc-nav-link ${isActive ? "active" : ""}`;

  return (
    <header className="cc-navbar">

      <div className="cc-nav-inner">

        {/* LOGO */}

        <Link
          to="/"
          className="cc-brand"
          onClick={closeMenu}
        >
          <span className="cc-brand-icon">
            <FaBriefcase />
          </span>

          <span>
            Career<span className="brand-highlight">
              Connect
            </span>
          </span>
        </Link>

        {/* NAVIGATION LINKS */}

        <div className={`cc-nav-links ${menuOpen ? "cc-open" : ""}`}>

          {user ? (
            <>
              <NavLink
                to="/"
                end
                className={navClass}
                onClick={closeMenu}
              >
                <FaHome />
                Home
              </NavLink>

              <NavLink
                to="/jobs"
                className={navClass}
                onClick={closeMenu}
              >
                <FaSearch />
                Find Jobs
              </NavLink>

              <NavLink
                to="/dashboard"
                className={navClass}
                onClick={closeMenu}
              >
                <FaThLarge />
                Dashboard
              </NavLink>

              <NavLink
                to="/profile"
                className={navClass}
                onClick={closeMenu}
              >
                <FaUserCircle />
                Profile
              </NavLink>

              {/* LOGOUT */}

              <button
                className="cc-nav-logout"
                onClick={handleLogout}
              >
                <FaSignOutAlt />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="cc-nav-link"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="cc-mobile-register"
                onClick={closeMenu}
              >
                Create Account
                <FaArrowRight />
              </Link>
            </>
          )}

        </div>

        {/* USER PROFILE / REGISTER */}

        <div className="cc-nav-right">

          {user ? (
            <div className="cc-user-chip">

              <span className="cc-user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </span>

              <span>{user.name}</span>

            </div>
          ) : (
            <Link
              to="/register"
              className="cc-register-btn"
            >
              Get Started
              <FaArrowRight />
            </Link>
          )}

        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          className="cc-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

    </header>
  );
}

export default Navbar;
