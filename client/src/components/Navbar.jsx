import React from "react";
import { Link } from "react-router-dom";
import "../css/Navbar.css";

const Navbar = ({ role }) => {
  const brandLink =
    role === "admin" ? "/dashboard" : role === "student" ? "/books" : "/";

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to={brandLink} className="navbar-brand">
          Academic Workload Platform
        </Link>
      </div>

      <div className="navbar-right">
        {role && (
          <Link to="/books" className="navbar-link">
            Planner
          </Link>
        )}

        {role === "admin" && (
          <Link to="/dashboard" className="navbar-link">
            Advisor Dashboard
          </Link>
        )}

        {role === "" ? (
          <Link to="/login" className="navbar-link btn-outline">
            Login
          </Link>
        ) : (
          <Link to="/logout" className="navbar-link btn-outline">
            Logout
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
