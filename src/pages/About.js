import React, { useEffect } from "react";
import { Link, useLocation, useOutletContext } from "react-router-dom";
import Reveal from "../components/Reveal";
import ContentState from "../components/ContentState";
import { useGalleryImages } from "../hooks/useGalleryImages";
import { useTimelineEvents } from "../hooks/useTimelineEvents";
import {
  identity,
  experience,
  internships,
  ventures,
  education,
  atIIML,
  competitions,
  leadership,
  robotics,
  beyondWork,
  skills,
  certifications,
  languages,
} from "../data/profile";

const SECTIONS = [
  ["experience", "Experience"],
  ["ventures", "Ventures"],
  ["education", "Education"],
  ["recognition", "Recognition"],
  ["leadership", "Leadership"],
  ["beyond", "Beyond work"],
  ["skills", "Skills"],
  ["timeline", "Timeline"],
];

// One old-style card section of the page.
const Panel = ({ id, title, intro, children }) => (
  <Reveal as="section" className="panel" id={id}>
    <h2 className="panel-title">{title}</h2>
    {intro && <p className="muted mb-4">{intro}</p>}
    {children}
  </Reveal>
);

const About = () => {
  const { settings } = useOutletContext();
  const { hash } = useLocation();
  const galleryQuery = useGalleryImages();
  const timelineQuery = useTimelineEvents();
  const { images: galleryImages } = galleryQuery;
  // Stored oldest-first; shown newest at the top.
  const { events: timelineEvents } = timelineQuery;

  // Deep links like /about#experience: scroll once the section exists.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <div className="page">
      <div className="wrap wrap-narrow">
        {/* ---------- bio ---------- */}
        <Reveal as="section" className="panel">
          <div className="row g-5">
            <div className="col-lg-7">
              <h1 className="display mb-4" style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)" }}>
                About <em>me</em>
              </h1>
              <div className="prose">
                {settings.aboutBio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="hero-actions">
                <Link to="/contact" className="btn-x btn-primary-x">
                  Contact me <i className="bi bi-arrow-right" />
                </Link>
                {settings.resumeUrl && (
                  <a href={settings.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-x btn-ghost-x">
                    <i className="bi bi-file-earmark-text" /> View résumé
                  </a>
                )}
              </div>
            </div>
            <div className="col-lg-5">
              <div className="portrait mb-4" style={{ aspectRatio: "4 / 3" }}>
                <span className="portrait-initials">{identity.initials}</span>
              </div>
              <dl className="mb-0">
                {[
                  ["Now", "MBA, IIM Lucknow · Class of 2027"],
                  ["Recently", "Consulting Intern, Miebach Consulting"],
                  ["Before", "Assistant Manager (Operations), L&T · 2021–2025"],
                  ["Founded", "EnnJoy · College Canteen"],
                  ["Based in", identity.location],
                  ["Languages", languages.join(" · ")],
                ].map(([k, v]) => (
                  <div key={k} className="d-flex gap-3 py-2" style={{ borderTop: "1px solid var(--line)" }}>
                    <dt className="small-caps" style={{ width: 84, flex: "none", fontWeight: 500 }}>{k}</dt>
                    <dd className="mb-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <nav className="sub-nav" aria-label="On this page">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
        </Reveal>

        {/* ---------- experience ---------- */}
        <Panel id="experience" title="Experience">
          {experience.map((job) => (
            <div className="exp" key={job.company}>
              <div className="exp-meta">
                <div className="period">{job.period}</div>
                <div className="small-caps mt-1">{job.location}</div>
                {job.progression && (
                  <ul className="ladder">
                    {job.progression.map((step) => (
                      <li key={step.title}>
                        <div className="fw-semibold">{step.title}</div>
                        <div className="small-caps">{step.period}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div>
                <h3 className="exp-company">{job.company}</h3>
                <div className="exp-role">{job.role}</div>
                <p className="mb-3" style={{ color: "var(--ink-2)", lineHeight: 1.65 }}>{job.summary}</p>
                {job.highlights && (
                  <ul className="bullets">
                    {job.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                )}
                {job.groups && (
                  <div className="row g-4 pt-2">
                    {job.groups.map((g) => (
                      <div className="col-md-6" key={g.title}>
                        <div className="exp-group-title">{g.title}</div>
                        <ul className="bullets mb-0">
                          {g.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                {job.recognition && (
                  <div className="badge-row">
                    {job.recognition.map((r) => (
                      <span className="badge-x" key={r}>
                        <i className="bi bi-star-fill" aria-hidden="true" /> {r}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          <div className="exp">
            <div className="exp-meta">
              <div className="period">2019 – 2021</div>
              <div className="small-caps mt-1">4 internships · 14 months</div>
            </div>
            <div>
              <h3 className="exp-company">Internships</h3>
              <div className="exp-role">Research, R&D and product design</div>
              <div className="row g-3 mt-1">
                {internships.map((it) => (
                  <div className="col-md-6" key={it.org}>
                    <div className="card-x">
                      <div className="small-caps mb-1">{it.period}</div>
                      <h4 className="h-card">{it.org}</h4>
                      <div className="muted small mb-3">{it.role}</div>
                      <ul className="bullets mb-0">
                        {it.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        {/* ---------- ventures ---------- */}
        <Panel id="ventures" title="Ventures" intro="Two platforms built from zero, each teaching me something different about users, teams and growth.">
          <div className="row g-3">
            {ventures.map((v) => (
              <div className="col-lg-6" key={v.name}>
                <div className="card-x">
                  <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
                    <div>
                      <h3 className="h-card" style={{ fontSize: "1.3rem" }}>{v.name}</h3>
                      <div className="exp-role mb-0">{v.role} · {v.period}</div>
                    </div>
                    {v.link && (
                      <a href={v.link} target="_blank" rel="noopener noreferrer" className="icon-btn" style={{ flex: "none" }} aria-label={`Visit ${v.name}`}>
                        <i className="bi bi-arrow-up-right" />
                      </a>
                    )}
                  </div>
                  <p className="my-3">{v.blurb}</p>
                  <ul className="bullets mb-0">
                    {v.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* ---------- education ---------- */}
        <Panel id="education" title="Education">
          <div className="row g-3">
            {education.map((e) => (
              <div className="col-md-6" key={e.degree}>
                <div className="card-x">
                  <div className="d-flex justify-content-between gap-3">
                    <div>
                      <div className="small-caps mb-1">{e.period}</div>
                      <h3 className="h-card">{e.school}</h3>
                      <div className="muted">{e.degree}</div>
                    </div>
                    <div className="edu-result text-end">{e.result}</div>
                  </div>
                  {e.notes.length > 0 && (
                    <ul className="bullets mt-3 mb-0">
                      {e.notes.map((n) => <li key={n}>{n}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="exp-group-title mt-4">Beyond the classroom at IIM Lucknow</div>
          <div className="row g-3">
            {atIIML.map((a) => (
              <div className="col-md-4" key={a.title}>
                <div className="card-x">
                  <h3 className="h-card">{a.title}</h3>
                  <p className="small">{a.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* ---------- recognition ---------- */}
        <Panel id="recognition" title="Competitions & Awards">
          <div className="row gx-5">
            {competitions.map((c) => (
              <div className="col-md-6" key={c.title}>
                <div className="award">
                  <i className="bi bi-award" aria-hidden="true" />
                  <div>
                    <div className="award-title">{c.title}</div>
                    <div className="small">{c.org}</div>
                    <div className="muted small">{c.detail}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="card-x mt-4">
            <div className="row g-4 align-items-center">
              <div className="col-md-4">
                <div className="icon-tile mb-3"><i className="bi bi-robot" /></div>
                <h3 className="h-card">Robotics at AMU</h3>
                <p className="muted mb-0">{robotics.summary}</p>
              </div>
              <div className="col-md-8">
                <ul className="bullets mb-0">
                  {robotics.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </Panel>

        {/* ---------- leadership ---------- */}
        <Panel id="leadership" title="Leadership & Giving Back">
          <div className="row g-3">
            {leadership.map((l) => (
              <div className="col-md-6" key={l.role}>
                <div className="card-x">
                  <div className="small-caps mb-1">{l.period}</div>
                  <h3 className="h-card">{l.role}</h3>
                  <p>{l.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* ---------- beyond work ---------- */}
        <Panel id="beyond" title="Beyond Work">
          <div className="row g-3">
            {beyondWork.map((b) => (
              <div className="col-sm-6 col-lg-4" key={b.title}>
                <div className="card-x hoverable">
                  <div className="icon-tile"><i className={`bi ${b.icon}`} /></div>
                  <h3 className="h-card">{b.title}</h3>
                  <p className="small">{b.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* ---------- skills ---------- */}
        <Panel id="skills" title="Skills & Certifications">
          <div className="row g-4">
            {skills.map((s) => (
              <div className="col-sm-6 col-lg-3" key={s.group}>
                <div className="exp-group-title">{s.group}</div>
                <ul className="tags">
                  {s.items.map((it) => <li className="tag" key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="row g-4 mt-2">
            <div className="col-lg-8">
              <div className="exp-group-title">Certifications</div>
              <ul className="bullets mb-0">
                {certifications.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div className="col-lg-4">
              <div className="exp-group-title">Languages</div>
              <p className="mb-0">{languages.join(" · ")}</p>
            </div>
          </div>
        </Panel>

        {/* ---------- gallery (shown once real photos exist) ---------- */}
        {galleryImages.length > 0 && (
          <Panel id="gallery" title="Gallery">
            <div className="row g-3">
              {galleryImages.slice(0, 3).map((img, idx) => (
                <div className="col-md-4" key={idx}>
                  <figure className="gallery-item mb-0">
                    <img src={img.src} alt={img.alt || `Photo ${idx + 1}`} loading="lazy" style={{ aspectRatio: "4 / 3", objectFit: "cover" }} />
                    {img.desc && <figcaption>{img.desc}</figcaption>}
                  </figure>
                </div>
              ))}
            </div>
            {galleryImages.length > 3 && (
              <div className="text-center mt-3">
                <Link to="/gallery" className="link-arrow">See all photos <i className="bi bi-arrow-right" /></Link>
              </div>
            )}
          </Panel>
        )}

        {/* ---------- timeline ---------- */}
        <Panel id="timeline" title="My Timeline">
          <ContentState {...timelineQuery} empty={timelineEvents.length === 0} what="the timeline" emptyText="Timeline coming soon." />
          <ul className="timeline">
            {[...timelineEvents].reverse().map((event, idx) => (
              <li key={`${event.year}-${idx}`}>
                <div className="timeline-year">{event.year}</div>
                <div>
                  <h3 className="h-card">{event.title}</h3>
                  {event.description && <p className="muted mb-0">{event.description}</p>}
                  {event.image && <img src={event.image} alt={event.title} loading="lazy" />}
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
};

export default About;
