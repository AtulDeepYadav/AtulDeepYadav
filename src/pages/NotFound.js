import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="hero" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
    <div className="wrap">
      <div className="eyebrow">404</div>
      <h1 className="display">
        This page took a <em>wrong turn</em>.
      </h1>
      <p className="lede mb-4">The link may be broken, or the page may have moved.</p>
      <Link to="/" className="btn-x btn-primary-x">
        <i className="bi bi-arrow-left" /> Back to home
      </Link>
    </div>
  </section>
);

export default NotFound;
