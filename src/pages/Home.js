import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Reveal from "../components/Reveal";
import ContentState from "../components/ContentState";
import ProjectCard from "../components/ProjectCard";
import { PrevArrow, NextArrow } from "../components/SliderArrows";
import { useProjects } from "../hooks/useProjects";
import { useBlogs } from "../hooks/useBlogs";
import { useGalleryImages } from "../hooks/useGalleryImages";
import { useUpdates } from "../hooks/useUpdates";
import { UpdateItem } from "./Updates";
import Subscribe from "../components/Subscribe";
import { identity, stats } from "../data/profile";

const formatMonth = (date) =>
  date ? new Date(date).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "";

const carousel = (count) => ({
  dots: true,
  infinite: count > 3, // looping clones slides, which looks broken with few of them
  speed: 600,
  autoplay: true,
  autoplaySpeed: 3500,
  pauseOnHover: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  swipeToSlide: true,
  prevArrow: <PrevArrow />,
  nextArrow: <NextArrow />,
  responsive: [
    { breakpoint: 992, settings: { slidesToShow: 2 } },
    { breakpoint: 600, settings: { slidesToShow: 1, arrows: false } },
  ],
});

const Home = () => {
  const { settings } = useOutletContext();
  const projectsQuery = useProjects();
  const blogsQuery = useBlogs();
  const galleryQuery = useGalleryImages();
  const { projects } = projectsQuery;
  const { blogs } = blogsQuery;
  const { images: galleryImages } = galleryQuery;
  const { updates } = useUpdates();
  const latestBlogs = [...blogs].sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 3);

  return (
    <div className="page">
      <div className="wrap">
        {/* ---------- welcome ---------- */}
        <section className="welcome text-center">
          <Reveal>
            <div className="eyebrow justify-content-center">Hello, I'm {identity.name}</div>
            <h1 className="display">
              Welcome to my <em>portfolio</em>
            </h1>
            <p className="lede mx-auto">{settings.heroTagline}</p>
            <ul className="hero-roles justify-content-center">
              {identity.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="hero-actions justify-content-center">
              <Link to="/contact" className="btn-x btn-primary-x">
                Get in touch <i className="bi bi-arrow-right" />
              </Link>
              {settings.resumeUrl && (
                <a href={settings.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-x btn-ghost-x">
                  <i className="bi bi-file-earmark-text" /> Résumé
                </a>
              )}
              {settings.socialLinks?.linkedin && (
                <a href={settings.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="btn-x btn-ghost-x">
                  <i className="bi bi-linkedin" /> LinkedIn
                </a>
              )}
            </div>
          </Reveal>
          <Reveal className="stats mt-5 text-start" delay={100}>
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </section>

        {/* ---------- about ---------- */}
        <Reveal as="section" className="panel">
          <div className="row align-items-center g-5">
            <div className="col-md-8">
              <h2 className="panel-title">About Me</h2>
              <p className="lede mb-4" style={{ maxWidth: "none" }}>{settings.aboutBio[0]}</p>
              <Link to="/about" className="btn-x btn-primary-x">
                More about me <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <div className="col-md-4">
              <div className="portrait mx-auto" style={{ maxWidth: 260 }}>
                <span className="portrait-initials">{identity.initials}</span>
              </div>
              <div className="now-card justify-content-center">
                <span className="pulse" aria-hidden="true" />
                <div>
                  <div className="small-caps">{identity.currently.label}</div>
                  <div className="fw-semibold">{identity.currently.title}</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------- latest updates ---------- */}
        {updates.length > 0 && (
          <Reveal as="section" className="panel">
            <div className="panel-head">
              <h2 className="panel-title">Latest updates</h2>
              <Link to="/updates" className="link-arrow">
                All updates <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <ul className="updates">
              {updates.slice(0, 3).map((u) => (
                <UpdateItem key={u.id || u.date} update={u} />
              ))}
            </ul>
          </Reveal>
        )}

        {/* ---------- projects ---------- */}
        <Reveal as="section" className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Projects</h2>
            <Link to="/projects" className="link-arrow">
              View all <i className="bi bi-arrow-right" />
            </Link>
          </div>
          <ContentState {...projectsQuery} empty={projects.length === 0} what="projects" emptyText="Projects coming soon." icon="bi-kanban" />
          {projects.length > 0 && (
            <div className="carousel-x">
              <Slider {...carousel(projects.length)}>
                {projects.map((project) => (
                  <div key={project.slug} className="slide">
                    <ProjectCard project={project} to={`/projects/${project.slug}`} />
                  </div>
                ))}
              </Slider>
            </div>
          )}
        </Reveal>

        {/* ---------- blogs ---------- */}
        <Reveal as="section" className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Blogs</h2>
            <Link to="/blogs" className="link-arrow">
              All posts <i className="bi bi-arrow-right" />
            </Link>
          </div>
          <ContentState {...blogsQuery} empty={blogs.length === 0} what="blogs" emptyText="Blog posts coming soon." icon="bi-pencil" />
          <div>
            {latestBlogs.map((blog) => (
              <Link key={blog.slug} to={`/blogs/${blog.slug}`} className="blog-row">
                <span className="small-caps">{formatMonth(blog.date)}</span>
                <div>
                  <h3 className="blog-title">{blog.title}</h3>
                  <p>{blog.summary}</p>
                </div>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Reveal>

        <Subscribe />

        {/* ---------- gallery (shown once real photos exist) ---------- */}
        {galleryImages.length > 0 && (
          <Reveal as="section" className="panel">
            <div className="panel-head">
              <h2 className="panel-title">Photo diary</h2>
              <Link to="/gallery" className="link-arrow">
                See all <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <div className="carousel-x">
              <Slider {...carousel(galleryImages.length)}>
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="slide">
                    <figure className="gallery-item mb-0">
                      <img src={img.src} alt={img.alt || `Photo ${idx + 1}`} style={{ aspectRatio: "4 / 3", objectFit: "cover" }} />
                      {img.desc && <figcaption>{img.desc}</figcaption>}
                    </figure>
                  </div>
                ))}
              </Slider>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
};

export default Home;
