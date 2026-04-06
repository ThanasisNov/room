import React from 'react';

const features = [
  {
    title: 'Comfort-First Living',
    text: 'A layout arranged for easy movement, restful moments, and a genuinely lived-in sense of ease.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5h-2v-2H7v2H5v-5Zm2 1h10v-1a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1ZM7 7a2 2 0 1 1 4 0v1H7V7Zm6 0a2 2 0 1 1 4 0v1h-4V7Z" />
      </svg>
    ),
  },
  {
    title: 'Elegant Design',
    text: 'Soft neutrals, natural wood tones, and curated decorative moments keep the interior refined and warm.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 4 7v5c0 5.25 3.44 8.94 8 10 4.56-1.06 8-4.75 8-10V7l-8-4Zm0 2.18 6 3v3.82c0 4.02-2.46 6.97-6 7.95-3.54-.98-6-3.93-6-7.95V8.18l6-3Zm-1 4.82h2v6h-2V10Zm0 7h2v2h-2v-2Z" />
      </svg>
    ),
  },
  {
    title: 'Natural Light',
    text: 'Large openings and bright exposures help the room stay airy, uplifting, and visually expansive.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5a1 1 0 0 1 1 1v1.05a5 5 0 1 1-2 0V6a1 1 0 0 1 1-1Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm7 2h2v2h-2v-2ZM3 11h2v2H3v-2Zm14.95-4.54 1.41-1.41 1.42 1.41-1.42 1.42-1.41-1.42ZM4.64 17.95l1.41-1.41 1.42 1.41-1.42 1.42-1.41-1.42Zm13.9 1.42-1.42-1.42 1.41-1.41 1.42 1.41-1.41 1.42ZM6.05 8.88 4.64 7.46l1.41-1.41 1.42 1.41-1.42 1.42Z" />
      </svg>
    ),
  },
  {
    title: 'Functional Layout',
    text: 'Dining, relaxation, and rest flow together clearly, making the space attractive and highly practical.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h7v7H4V4Zm9 0h7v4h-7V4ZM4 13h4v7H4v-7Zm6 0h10v7H10v-7Zm5-7v2h3V6h-3ZM6 6v3h3V6H6Zm0 9v3h1v-3H6Zm6 0v3h6v-3h-6Z" />
      </svg>
    ),
  },
];

function FeatureSection() {
  return (
    <section className="section" id="highlights">
      <div className="container">
        <div className="section-heading reveal" data-reveal>
          <p className="eyebrow">Highlights</p>
          <h2>Designed to feel polished, practical, and quietly luxurious.</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <article
              className="feature-card reveal"
              data-reveal
              key={feature.title}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;
