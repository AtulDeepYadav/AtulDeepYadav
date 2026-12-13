import React from "react";

const NAME = "Atul Deep Yadav";

// Renders editable text (from site settings) with the owner's name highlighted,
// as the hand-written copy used to.
const HighlightName = ({ text }) => {
  if (!text) return null;
  const parts = text.split(NAME);
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && <span className="text-info fw-semibold">{NAME}</span>}
    </React.Fragment>
  ));
};

export default HighlightName;
