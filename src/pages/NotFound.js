import React from "react";
import { Link, useOutletContext } from "react-router-dom";

const NotFound = () => {
  const { darkMode } = useOutletContext();

  return (
    <main
      className={`container py-5 text-center ${darkMode ? "bg-dark text-white" : "bg-light text-dark"}`}
      style={{ minHeight: "70vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}
    >
      <h1 className="display-3 fw-bold mb-3">404</h1>
      <p className="fs-5 mb-4">This page doesn't exist — looks like you followed a broken link.</p>
      <Link to="/" className={`btn btn-${darkMode ? "info" : "primary"} fw-semibold px-4`}>
        Back to Home
      </Link>
    </main>
  );
};

export default NotFound;
