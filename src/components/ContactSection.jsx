import React from 'react';

function ContactSection({ content, image, phone }) {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-panel">
        <div className="contact-copy reveal" data-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.body}</p>
          <div className="contact-number">{phone}</div>
          <div className="contact-actions">
            <a className="button button-primary" href={`tel:${phone}`}>
              {content.primaryCta}
            </a>
            <a className="button button-secondary" href="#top">
              {content.secondaryCta}
            </a>
          </div>
          <div className="contact-inline-note">
            <strong>{content.infoTitle}</strong>
            <span>{content.infoBody}</span>
          </div>
        </div>
        <div className="contact-image reveal" data-reveal>
          <img src={image.src} alt={image.alt} />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
