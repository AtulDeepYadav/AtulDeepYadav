import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Modal } from "react-bootstrap";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useProjects } from "../hooks/useProjects";
import ContentState from "../components/ContentState";
import Reveal from "../components/Reveal";
import ProjectCard, { techList } from "../components/ProjectCard";
import ProjectCover from "../components/ProjectCover";
import { PLACEHOLDER_IMAGE } from "../lib/content";

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
};

const DETAILS = [
  ["contribution", "My role"],
  ["challenges", "The hard part"],
  ["impact", "Impact"],
];

const Projects = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const projectsQuery = useProjects();
  const { projects, loading } = projectsQuery;

  const selected = slug ? projects.find((p) => p.slug === slug) : null;

  // Unknown slug -> bounce back to the grid instead of showing an empty modal.
  // Wait for the data first, or every deep link would bounce while it loads.
  useEffect(() => {
    if (!loading && slug && !selected) navigate("/projects", { replace: true });
  }, [loading, slug, selected, navigate]);

  const close = () => navigate("/projects");
  const realImages = selected ? selected.images.filter((src) => src && src !== PLACEHOLDER_IMAGE) : [];

  return (
    <>
      <section className="hero pb-4">
        <div className="wrap">
          <div className="eyebrow">Work</div>
          <h1 className="display">
            Projects that <em>shipped</em>.
          </h1>
          <p className="lede">
            Tools, platforms and analyses from consulting, four years in infrastructure operations, two start-ups and an
            engineering degree. Open any card for the full story: the problem, my role and what changed.
          </p>
        </div>
      </section>

      <section className="pb-5">
        <div className="wrap">
          <ContentState {...projectsQuery} empty={projects.length === 0} what="projects" emptyText="Projects coming soon." icon="bi-kanban" />
          <div className="row g-4">
            {projects.map((project, i) => (
              <div key={project.slug} className="col-md-6 col-lg-4">
                <Reveal delay={(i % 3) * 80} className="h-100">
                  <ProjectCard project={project} to={`/projects/${project.slug}`} />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal show={Boolean(selected)} onHide={close} size="lg" centered className="modal-x">
        {selected && (
          <>
            <Modal.Header closeButton>
              <Modal.Title as="h2" className="h-card mb-0" style={{ fontSize: "1.05rem" }}>
                Project
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="cover" style={{ aspectRatio: "16 / 7" }}>
                {realImages.length > 1 ? (
                  <Slider {...sliderSettings}>
                    {realImages.map((img, idx) => (
                      <div key={idx}>
                        <img src={img} alt={`${selected.title} ${idx + 1}`} className="cover-img" style={{ aspectRatio: "16 / 7" }} />
                      </div>
                    ))}
                  </Slider>
                ) : (
                  <ProjectCover project={realImages[0] ? { ...selected, cover: realImages[0] } : selected} />
                )}
              </div>
              <div className="p-4 p-md-5">
                <h3 className="exp-company mb-2">{selected.title}</h3>
                {selected.shortDescription && <p className="lede mb-4" style={{ fontSize: "1.08rem" }}>{selected.shortDescription}</p>}
                {selected.detailedDescription && (
                  <div className="prose" style={{ whiteSpace: "pre-line" }}>
                    <p>{selected.detailedDescription}</p>
                  </div>
                )}
                {selected.technologies && (
                  <ul className="tags mb-2">
                    {techList(selected.technologies).map((t) => (
                      <li className="tag" key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                <div className="detail-grid">
                  {DETAILS.filter(([key]) => selected[key]).map(([key, label]) => (
                    <div key={key} style={key === "impact" ? { gridColumn: "1 / -1" } : undefined}>
                      <h6>{label}</h6>
                      <p>{selected[key]}</p>
                    </div>
                  ))}
                </div>
                {selected.link && (
                  <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn-x btn-primary-x mt-4">
                    Visit project <i className="bi bi-arrow-up-right" />
                  </a>
                )}
              </div>
            </Modal.Body>
          </>
        )}
      </Modal>
    </>
  );
};

export default Projects;
