import React from "react";
import { Link } from "react-router-dom";
import { identity } from "../data/profile";

// Order and icon of each social network; links come from site settings, and a
// network with no link set is hidden.
export const SOCIALS = [
  { key: "linkedin", icon: "bi-linkedin", title: "LinkedIn" },
  { key: "github", icon: "bi-github", title: "GitHub" },
  { key: "medium", icon: "bi-medium", title: "Medium" },
  { key: "twitter", icon: "bi-twitter-x", title: "X (Twitter)" },
  { key: "instagram", icon: "bi-instagram", title: "Instagram" },
  { key: "facebook", icon: "bi-facebook", title: "Facebook" },
  { key: "youtube", icon: "bi-youtube", title: "YouTube" },
];

export const SocialLinks = ({ links = {} }) => (
  <div className="socials">
    {SOCIALS.filter((s) => links[s.key]).map((s) => (
      <a key={s.key} href={links[s.key]} target="_blank" rel="noopener noreferrer" title={s.title} aria-label={s.title}>
        <i className={`bi ${s.icon}`} />
      </a>
    ))}
  </div>
);

const Footer = ({ settings }) => {
  const { contactEmail, socialLinks = {}, resumeUrl } = settings;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="row g-5">
          <div className="col-lg-5">
            <Link to="/" className="brand mb-3">
              <span className="monogram">{identity.initials}</span>
              <span className="brand-name">{identity.name}</span>
            </Link>
            <p className="muted mt-3 mb-4" style={{ maxWidth: 380 }}>
              Engineer turned MBA candidate at IIM Lucknow. Operations, strategy and the digital tools that connect them.
            </p>
            <SocialLinks links={socialLinks} />
          </div>
          <div className="col-6 col-lg-3">
            <h6>Explore</h6>
            <ul className="footer-links">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/about#experience">Experience</Link></li>
              <li><Link to="/projects">Work</Link></li>
              <li><Link to="/blogs">Writing</Link></li>
              <li><Link to="/updates">Updates</Link></li>
              <li><Link to="/now">Now</Link></li>
              <li><Link to="/gallery">Photo diary</Link></li>
              {resumeUrl && (
                <li><a href={resumeUrl} target="_blank" rel="noopener noreferrer">Résumé</a></li>
              )}
            </ul>
          </div>
          <div className="col-6 col-lg-4">
            <h6>Get in touch</h6>
            <ul className="footer-links">
              {contactEmail && (
                <li><a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
              )}
              <li><a href={identity.phoneHref}>{identity.phone}</a></li>
              <li className="muted">{identity.location}</li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>&copy; {new Date().getFullYear()} {identity.name}</span>
          <span>Built with React · Designed &amp; coded by me</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
