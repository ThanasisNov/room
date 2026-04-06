import React from 'react';

const icons = [
  (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3c3.96 0 7.31 2.58 8.46 6.15-.8-.74-1.88-1.2-3.06-1.2-2.49 0-4.5 2.01-4.5 4.5 0 1.22.48 2.33 1.27 3.14a5.74 5.74 0 0 1-2.17.41A5.99 5.99 0 0 1 6 10c0-1.05.28-2.03.77-2.88A9.01 9.01 0 0 1 12 3Zm-7 9.5C5 16.64 8.36 20 12.5 20c2.52 0 4.75-1.25 6.11-3.16a6.42 6.42 0 0 1-3.11.8A6.5 6.5 0 0 1 9 11.14c0-1.07.26-2.08.73-2.97A7.52 7.52 0 0 0 5 12.5Z" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5h-2v-2H7v2H5v-5Zm2 1h10v-1a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1ZM7 7a2 2 0 1 1 4 0v1H7V7Zm6 0a2 2 0 1 1 4 0v1h-4V7Z" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 4 7v5c0 5.25 3.44 8.94 8 10 4.56-1.06 8-4.75 8-10V7l-8-4Zm0 2.18 6 3v3.82c0 4.02-2.46 6.97-6 7.95-3.54-.98-6-3.93-6-7.95V8.18l6-3Z" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8Zm2 .91V18h2v-6h8v6h2v-6.09L12 6.66 6 11.91Z" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 3a3 3 0 0 1 3 3v1h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1V6a3 3 0 0 1 3-3Zm0 6H7v10h10V9h-2v1h-2V9H9v1H7V9h2Zm0-4a1 1 0 0 0-1 1v1h2V6a1 1 0 0 0-1-1Z" />
    </svg>
  ),
  (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21.35 10.55 20C5.4 15.36 2 12.28 2 8.5A4.5 4.5 0 0 1 6.5 4c1.74 0 3.41.81 4.5 2.09A6.02 6.02 0 0 1 15.5 4 4.5 4.5 0 0 1 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
    </svg>
  ),
];

function HighlightsSection({ content }) {
  return (
    <section className="section" id="highlights">
      <div className="container">
        <div className="section-heading reveal" data-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
        </div>

        <div className="feature-grid">
          {content.items.map((item, index) => (
            <article
              key={item.title}
              className="feature-card reveal"
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="feature-icon">{icons[index % icons.length]}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HighlightsSection;
