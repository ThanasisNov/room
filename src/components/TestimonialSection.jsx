import React from 'react';

function TestimonialSection({ image }) {
  return (
    <section className="section testimonial-section">
      <div className="container testimonial-layout">
        <div className="testimonial-card reveal" data-reveal>
          <p className="eyebrow">Atmosphere</p>
          <blockquote>
            “The space immediately feels calm and elevated. It has the warmth of a home, the
            clarity of a modern interior, and the charm of a boutique stay.”
          </blockquote>
          <span>Presentation Highlight</span>
        </div>
        <div className="testimonial-image reveal" data-reveal>
          <img src={image.src} alt={image.alt} />
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
