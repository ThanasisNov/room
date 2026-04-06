import React from 'react';

function HeroSection({ content, image }) {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div className="hero-copy reveal" data-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p className="hero-text">{content.subtitle}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#gallery">
              {content.primaryCta}
            </a>
            <a className="button button-secondary" href="#contact">
              {content.secondaryCta}
            </a>
          </div>
          <div className="hero-stats">
            {content.stats.map((stat) => (
              <div key={stat.value}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual reveal" data-reveal>
          <div className="hero-image-card">
            <img src={image.src} alt={image.alt} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
