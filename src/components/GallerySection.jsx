import React from 'react';

function GallerySection({ content, images, onOpen }) {
  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="section-heading reveal" data-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <button
              type="button"
              className={`gallery-card gallery-card-${image.orientation} reveal`}
              data-reveal
              key={image.id}
              onClick={() => onOpen(index)}
              style={{ transitionDelay: `${(index % 6) * 70}ms` }}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
              <span className="gallery-overlay">
                <span>{content.cta}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
