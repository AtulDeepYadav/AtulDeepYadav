import React from "react";
import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const navLinkClass = ({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`;

const Header = ({ darkMode, setDarkMode }) => {
  const handleToggle = () => setDarkMode((prev) => !prev);

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"} shadow-sm`}>
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/" end>
          <img
            src="/ADY_Logo.png"
            alt="Logo"
            style={{ height: 40, width: 100, borderRadius: "10%", objectFit: "cover" }}
          />
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/about">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/projects">Projects</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/blogs">Blogs</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/contact">Contact Me</NavLink>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="https://github.com/AtulDeepYadav/AtulDeepYadav/raw/main/ADY_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/gallery">Gallery</NavLink>
            </li>
          </ul>
          <button
            className={`btn btn-sm ms-3 ${darkMode ? "btn-light" : "btn-dark"}`}
            onClick={handleToggle}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
