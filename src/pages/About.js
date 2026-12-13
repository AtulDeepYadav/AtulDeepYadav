import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import ContentState from "../components/ContentState";
import HighlightName from "../components/HighlightName";
import { useGalleryImages } from "../hooks/useGalleryImages";
import { useTimelineEvents } from "../hooks/useTimelineEvents";

const About = () => {
  const { darkMode, settings } = useOutletContext();
  const galleryQuery = useGalleryImages();
  const timelineQuery = useTimelineEvents();
  const { images: galleryImages } = galleryQuery;
  // Stored oldest-first; shown newest at the top.
  const { events: timelineEvents } = timelineQuery;

  return (
    <main
      className={`container py-5 ${darkMode ? "bg-dark text-white" : "bg-light text-dark"}`}
      style={{ minHeight: "90vh" }}
    >
      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <div className={`card shadow border-0 ${darkMode ? "bg-secondary text-white" : ""}`} style={{ borderRadius: "1.5rem" }}>
            <div className="card-body p-5">
              <h1 className="card-title fw-bold mb-4" style={{ fontSize: "2.5rem", letterSpacing: "-1px" }}>
                About Me
              </h1>
              {settings.aboutBio.map((paragraph, idx) => (
                <p key={idx} className="card-text fs-5 mb-4">
                  <HighlightName text={paragraph} />
                </p>
              ))}
              <div className="mt-4 d-flex flex-wrap gap-3">
                {settings.contactEmail && (
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="btn btn-outline-info fw-semibold px-4"
                  >
                    Contact Me
                  </a>
                )}
                {settings.resumeUrl && (
                  <a
                    href={settings.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-info fw-semibold px-4"
                  >
                    View Resume
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Gallery Section */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <div className={`card shadow border-0 ${darkMode ? "bg-secondary text-white" : ""}`} style={{ borderRadius: "1.5rem" }}>
            <div className="card-body p-4">
              <h2 className="fw-bold mb-4 text-center" style={{ letterSpacing: "-0.5px" }}>Gallery</h2>
              <ContentState {...galleryQuery} empty={galleryImages.length === 0} what="photos" emptyText="Photos coming soon." />
              <div className="d-flex flex-wrap justify-content-center gap-4">
                {galleryImages.slice(0, 3).map((img, idx) => (
                  <div key={idx} style={{ width: 160, height: 160, borderRadius: "1rem", overflow: "hidden", background: "#eee" }}>
                    <img src={img.src} alt={img.alt || `Gallery ${idx + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                ))}
              </div>
              {galleryImages.length > 3 && (
                <div className="text-center mt-3">
                  <Link to="/gallery" className="link-info">See all photos</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className={`card shadow border-0 ${darkMode ? "bg-secondary text-white" : ""}`} style={{ borderRadius: "1.5rem" }}>
            <div className="card-body p-5">
              <h2 className="fw-bold mb-4 text-center" style={{ letterSpacing: "-0.5px" }}>My Timeline</h2>
              <div className="timeline position-relative" style={{ marginLeft: "1rem" }}>
                {/* Center the line between the dots */}
                <div
                  style={{
                    position: "absolute",
                    left: "20px",
                    top: "40px",
                    bottom: "40px",
                    width: "4px",
                    background: "linear-gradient(180deg, #00bfff 0%, #0a174e 100%)",
                    borderRadius: "2px",
                    zIndex: 0,
                  }}
                />
                <ul className="list-unstyled mb-0" style={{ position: "relative", zIndex: 1, paddingLeft: 0, marginBottom: 0 }}>
                  {[...timelineEvents].reverse().map((event, idx) => (
                    <li key={idx} className="mb-5 d-flex align-items-start" style={{ position: "relative" }}>
                      <div style={{
                        // Grows into a pill for longer labels like "2021-2024".
                        minWidth: 40,
                        height: 40,
                        padding: "0 10px",
                        whiteSpace: "nowrap",
                        borderRadius: 20,
                        background: "#ffd180",
                        color: "#0a174e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        boxShadow: "0 2px 8px #ffd18044",
                        position: "relative",
                        zIndex: 2,
                        marginRight: "1.5rem",
                        left: "0px"
                      }}>
                        {event.year}
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">{event.title}</h5>
                        <p className="mb-1">{event.description}</p>
                        {event.image && (
                          <img
                            src={event.image}
                            alt={event.title}
                            style={{
                              width: 120,
                              height: 120,
                              objectFit: "cover",
                              borderRadius: "0.75rem",
                              marginTop: "0.5rem"
                            }}
                          />
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <ContentState {...timelineQuery} empty={timelineEvents.length === 0} what="the timeline" emptyText="Timeline coming soon." />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
