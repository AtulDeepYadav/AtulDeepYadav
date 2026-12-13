import React from "react";
import { useGalleryImages } from "../hooks/useGalleryImages";
import ContentState from "../components/ContentState";

const Gallery = () => {
  const galleryQuery = useGalleryImages();
  const { images } = galleryQuery;

  return (
    <>
      <section className="hero pb-4">
        <div className="wrap">
          <div className="eyebrow">Gallery</div>
          <h1 className="display">
            Moments <em>along the way</em>.
          </h1>
          <p className="lede">Project sites, stages, pitch decks and football pitches.</p>
        </div>
      </section>
      <section className="pb-5">
        <div className="wrap">
          <ContentState {...galleryQuery} empty={images.length === 0} what="the gallery" emptyText="Photos are on their way." icon="bi-camera" />
          <div className="gallery-grid">
            {images.map((img, idx) => (
              <figure className="gallery-item" key={idx}>
                <img src={img.src} alt={img.alt || `Photo ${idx + 1}`} loading="lazy" />
                {img.desc && <figcaption>{img.desc}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
