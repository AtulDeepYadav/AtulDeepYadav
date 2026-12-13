import React from "react";

// Order and look of the social icons; links come from site settings, and a
// network with no link set is hidden.
const SOCIALS = [
  { key: "github", icon: "bi-github", title: "GitHub", light: "text-dark" },
  { key: "linkedin", icon: "bi-linkedin", title: "LinkedIn", light: "text-primary" },
  { key: "twitter", icon: "bi-twitter-x", title: "X (Twitter)", light: "text-primary" },
  { key: "facebook", icon: "bi-facebook", title: "Facebook", light: "text-primary" },
  { key: "instagram", icon: "bi-instagram", title: "Instagram", light: "text-danger" },
  { key: "youtube", icon: "bi-youtube", title: "YouTube", light: "text-danger" },
];

const Footer = ({ darkMode, settings }) => {
  const { contactEmail, socialLinks = {} } = settings;

  return (
    <footer className={`py-3 mt-auto ${darkMode ? "bg-dark text-white" : "bg-light text-dark"}`}>
      <div className="container text-center">
        <div>
          &copy; {new Date().getFullYear()} <span className="fw-bold">Atul Deep Yadav</span>
        </div>
        <div className="my-2 d-flex justify-content-center gap-3 flex-wrap">
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              className={`fs-4 ${darkMode ? "text-info" : "text-primary"}`}
              title="Email"
            >
              <i className="bi bi-envelope-fill"></i>
            </a>
          )}
          {SOCIALS.filter((s) => socialLinks[s.key]).map((s) => (
            <a
              key={s.key}
              href={socialLinks[s.key]}
              className={`fs-4 ${darkMode ? "text-info" : s.light}`}
              target="_blank"
              rel="noopener noreferrer"
              title={s.title}
            >
              <i className={`bi ${s.icon}`}></i>
            </a>
          ))}
        </div>
        <div style={{ fontSize: "0.95rem" }} className="mt-1">
          <span className="me-1">⚙️</span>
          <span>
            Just a guy blending tech, thoughts, and tenacity
          </span>
          <span className="ms-1" role="img" aria-label="heart">💡</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
