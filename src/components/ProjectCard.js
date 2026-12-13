import React from "react";
import { Link } from "react-router-dom";
import ProjectCover from "./ProjectCover";

// First sentence (or clause) of the impact text, for the card footer.
const shortImpact = (impact) => (impact ? impact.split(/[.;]\s/)[0].replace(/[.;]$/, "") : "");

export const techList = (technologies) =>
  (technologies || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

const ProjectCard = ({ project, to }) => (
  <Link to={to} className="project-card" aria-label={`Open details for ${project.title}`} style={{ textDecoration: "none" }}>
    <div className="cover">
      <ProjectCover project={project} />
    </div>
    <div className="project-body">
      <h3 className="h-card">{project.title}</h3>
      <p>{project.shortDescription}</p>
      {project.technologies && (
        <ul className="tags mt-1">
          {techList(project.technologies)
            .slice(0, 3)
            .map((t) => (
              <li className="tag" key={t}>{t}</li>
            ))}
        </ul>
      )}
      {project.impact && (
        <p className="project-impact">
          <strong>Impact · </strong>
          {shortImpact(project.impact)}
        </p>
      )}
    </div>
  </Link>
);

export default ProjectCard;
