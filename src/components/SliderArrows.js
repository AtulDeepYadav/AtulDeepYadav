import React from "react";

// Round arrow buttons for react-slick. Slick passes className/style/onClick;
// only onClick is used so the theme styles apply.
export const PrevArrow = ({ onClick }) => (
  <button type="button" className="slider-arrow prev" onClick={onClick} aria-label="Previous">
    <i className="bi bi-chevron-left" />
  </button>
);

export const NextArrow = ({ onClick }) => (
  <button type="button" className="slider-arrow next" onClick={onClick} aria-label="Next">
    <i className="bi bi-chevron-right" />
  </button>
);
