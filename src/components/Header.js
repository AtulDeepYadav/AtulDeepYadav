import React, { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { identity } from "../data/profile";

const LINKS = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Work" },
  { to: "/blogs", label: "Writing" },
  { to: "/updates", label: "Updates" },
  { to: "/now", label: "Now" },
  { to: "/contact", label: "Contact" },
];

const navLinkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

const Header = ({ theme, onToggleTheme, resumeUrl }) => {
  const collapseRef = useRef(null);
  const { pathname } = useLocation();

  // Close the mobile menu after navigating. Bootstrap's collapse reads its
  // open state from the "show" class, so clearing it is enough.
  useEffect(() => {
    const el = collapseRef.current;
    if (!el || !el.classList.contains("show")) return;
    el.classList.remove("show");
    document.querySelector('[data-bs-target="#siteNav"]')?.setAttribute("aria-expanded", "false");
  }, [pathname]);

  const dark = theme === "dark";

  return (
    <header className="nav-shell">
      <nav className="navbar navbar-expand-lg">
        <div className="wrap d-flex flex-wrap align-items-center justify-content-between">
          <NavLink className="brand" to="/" end aria-label={`${identity.name}, home`}>
            <span className="monogram">{identity.initials}</span>
            <span className="brand-name d-none d-sm-inline">{identity.name}</span>
          </NavLink>

          <div className="d-flex align-items-center gap-2 d-lg-none">
            <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
              <i className={`bi ${dark ? "bi-sun" : "bi-moon-stars"}`} />
            </button>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#siteNav"
              aria-controls="siteNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <i className="bi bi-list fs-5" />
            </button>
          </div>

          <div className="collapse navbar-collapse flex-grow-0" id="siteNav" ref={collapseRef}>
            <ul className="navbar-nav align-items-lg-center">
              {LINKS.map((l) => (
                <li className="nav-item" key={l.to}>
                  <NavLink className={navLinkClass} to={l.to}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
              {resumeUrl && (
                <li className="nav-item">
                  <a className="nav-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">
                    Résumé <i className="bi bi-arrow-up-right small" />
                  </a>
                </li>
              )}
            </ul>
            <div className="nav-actions d-none d-lg-flex align-items-center ms-3">
              <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
                <i className={`bi ${dark ? "bi-sun" : "bi-moon-stars"}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
