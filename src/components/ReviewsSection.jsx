import React from 'react';

function ReviewsSection({ content, items }) {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="section-heading reveal" data-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
        </div>

        <div className="reviews-summary reveal" data-reveal>
          <div className="reviews-score">
            <span>{content.ratingLabel}</span>
            <strong>9.9</strong>
            <p>{content.summaryLabel}</p>
          </div>
          <div className="reviews-meta">
            <div className="reviews-count">{content.countLabel}</div>
            <div className="reviews-categories">
              {content.categories.map((category) => (
                <div key={category.label} className="reviews-category">
                  <span>{category.label}</span>
                  <strong>{category.score}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {items.map((review, index) => (
            <article
              key={review.id}
              className="review-card reveal"
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="review-card-top">
                <div>
                  <h3>{review.name}</h3>
                  <span>{review.country}</span>
                </div>
                <div className="review-rating">
                  <span>★</span>
                  <strong>{review.rating}</strong>
                </div>
              </div>
              <p>{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
