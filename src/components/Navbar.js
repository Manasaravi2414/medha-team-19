import React from "react";
import { Link, NavLink } from "react-router-dom";

function AppNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/dashboard">
          Mock Interview Platform
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#appNavbar"
          aria-controls="appNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="appNavbar">
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link" to="/login">
              Login
            </NavLink>
            <NavLink className="nav-link" to="/signup">
              Signup
            </NavLink>
            <NavLink className="nav-link" to="/dashboard">
              Student Dashboard
            </NavLink>
            <NavLink className="nav-link" to="/mentor-dashboard">
              Mentor Dashboard
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default AppNavbar;
