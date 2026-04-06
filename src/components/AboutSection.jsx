import React from 'react';

function AboutSection({ content, images, accentImage }) {
  return (
    <section className="section" id="about">
      <div className="container about-layout">
        <div className="section-copy reveal" data-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.body}</p>
          <p>{content.bodySecondary}</p>
          <div className="about-note">
            <span>{content.noteTitle}</span>
            <p>{content.noteBody}</p>
          </div>
        </div>

        <div className="about-collage reveal" data-reveal>
          <div className="about-primary">
            <img src={images[0]?.src} alt={images[0]?.alt} />
          </div>
          <div className="about-secondary">
            <img src={images[1]?.src} alt={images[1]?.alt} />
          </div>
          <div className="about-accent">
            <img src={accentImage?.src} alt={accentImage?.alt} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
