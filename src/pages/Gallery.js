import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import { useGalleryImages } from "../hooks/useGalleryImages";
import ContentState from "../components/ContentState";

const monthKey = (date) => (date ? date.slice(0, 7) : "undated");
const monthLabel = (key) =>
  key === "undated"
    ? "Other moments"
    : new Date(`${key}-01`).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
const dayLabel = (date) =>
  date ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : null;

// Photo diary: photos grouped by month, newest first. Undated photos go last.
const Gallery = () => {
  const galleryQuery = useGalleryImages();
  const { images } = galleryQuery;
  const [open, setOpen] = useState(null);

  const sorted = [...images].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const groups = [];
  sorted.forEach((img) => {
    const key = monthKey(img.date);
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(img);
    else groups.push({ key, items: [img] });
  });

  return (
    <div className="page">
      <div className="wrap">
        <section className="welcome pt-3 pb-4">
          <div className="eyebrow">Photo diary</div>
          <h1 className="display">
            Moments <em>along the way</em>.
          </h1>
          <p className="lede">Project sites, stages, pitch decks and football pitches.</p>
        </section>

        <ContentState {...galleryQuery} empty={images.length === 0} what="the photo diary" emptyText="Photos are on their way." icon="bi-camera" />

        {groups.map((g) => (
          <section key={g.key} className="diary-month">
            <h2 className="diary-month-title">{monthLabel(g.key)}</h2>
            <div className="gallery-grid">
              {g.items.map((img, idx) => (
                <figure className="gallery-item" key={`${g.key}-${idx}`}>
                  <button type="button" className="gallery-open" onClick={() => setOpen(img)} aria-label={`Open photo: ${img.alt || img.desc || "photo"}`}>
                    <img src={img.src} alt={img.alt || ""} loading="lazy" />
                  </button>
                  {(img.desc || img.location || img.date) && (
                    <figcaption>
                      {img.desc && <span>{img.desc}</span>}
                      <span className="diary-meta">{[img.location, dayLabel(img.date)].filter(Boolean).join(" · ")}</span>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Modal show={Boolean(open)} onHide={() => setOpen(null)} size="xl" centered className="modal-x">
        {open && (
          <>
            <Modal.Header closeButton>
              <Modal.Title as="div" className="small-caps">
                {[open.location, dayLabel(open.date)].filter(Boolean).join(" · ")}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-0">
              <img src={open.src} alt={open.alt || ""} style={{ width: "100%", maxHeight: "78vh", objectFit: "contain", background: "#000" }} />
              {open.desc && <p className="p-3 mb-0">{open.desc}</p>}
            </Modal.Body>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Gallery;
