import React from "react";
import { PLACEHOLDER_IMAGE } from "../lib/content";

// Gradient pairs that read well under white text in both themes.
const PALETTES = [
  ["#0f6b5c", "#14322d"],
  ["#1e3a8a", "#0f172a"],
  ["#9a3412", "#3b1407"],
  ["#5b21b6", "#1e1035"],
  ["#0e7490", "#082f3a"],
  ["#a16207", "#2f1d05"],
  ["#be123c", "#3a0614"],
  ["#3f6212", "#16210a"],
];

const ICONS = ["bi-diagram-3", "bi-graph-up-arrow", "bi-lightning-charge", "bi-cpu", "bi-people", "bi-gear-wide-connected", "bi-rocket-takeoff", "bi-bezier2"];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function initials(title) {
  return title
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

// The project's cover photo, or generated cover art while it has none.
const ProjectCover = ({ project }) => {
  if (project.cover && project.cover !== PLACEHOLDER_IMAGE) {
    return <img className="cover-img" src={project.cover} alt={project.title} loading="lazy" />;
  }
  const h = hash(project.slug || project.title);
  const [a, b] = PALETTES[h % PALETTES.length];
  return (
    <div
      className="cover-art"
      style={{ background: `radial-gradient(120% 120% at 100% 0%, ${a}, ${b})` }}
      role="img"
      aria-label={project.title}
    >
      <i className={`bi ${ICONS[(h >> 3) % ICONS.length]}`} aria-hidden="true" />
      <span>{initials(project.title)}</span>
    </div>
  );
};

export default ProjectCover;
