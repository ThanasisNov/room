import React from 'react';

function IntroSection({ images, accentImage }) {
  return (
    <section className="section" id="about">
      <div className="container split-layout">
        <div className="section-copy reveal" data-reveal>
          <p className="eyebrow">About The Room</p>
          <h2>Elegant living shaped around light, calm, and everyday ease.</h2>
          <p>
            This interior blends soft finishes, clean lines, and practical comfort into a room
            that feels instantly settled. Every angle is designed to make the most of natural
            light, while the furniture layout and quiet palette create an atmosphere that is both
            stylish and restful.
          </p>
          <div className="about-note">
            <span>Atmosphere</span>
            <p>
              Boutique apartment character with cozy details, open flow, and a serene visual rhythm.
            </p>
          </div>
        </div>

        <div className="about-collage reveal" data-reveal>
          <div className="about-primary">
            <img src={images[0].src} alt={images[0].alt} />
          </div>
          <div className="about-secondary">
            <img src={images[1].src} alt={images[1].alt} />
          </div>
          <div className="about-accent">
            <img src={accentImage.src} alt={accentImage.alt} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;
