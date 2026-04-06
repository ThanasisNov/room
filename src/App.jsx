import React, { useEffect, useMemo, useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import HeroSection from './components/HeroSection';
import HighlightsSection from './components/HighlightsSection';
import NavBar from './components/NavBar';
import ReviewsSection from './components/ReviewsSection';
import { reviews } from './data/reviews';
import { buildRoomImageSet } from './data/roomImages';
import { translations } from './data/translations';

function App() {
  const images = useMemo(() => buildRoomImageSet(), []);
  const [language, setLanguage] = useState('en');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'el';
  }, [language]);

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px',
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      }
      if (event.key === 'ArrowRight') {
        setLightboxIndex((current) => (current + 1) % images.gallery.length);
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((current) => (current - 1 + images.gallery.length) % images.gallery.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [images.gallery.length, lightboxIndex]);

  if (!images.hero || images.about.length < 2 || !images.view || !images.contact) {
    return (
      <div className="page-shell">
        <div className="container section">
          <div className="empty-state">
            <p className="eyebrow">Content Error</p>
            <h1>Property images could not be loaded.</h1>
            <p>Check the local files inside <code>rsc/photos</code> and restart the development server.</p>
          </div>
        </div>
      </div>
    );
  }

  const activeLightboxImage = lightboxIndex !== null ? images.gallery[lightboxIndex] : null;
  const localizedReviews = reviews.map((review) => ({
    ...review,
    text: review.text[language],
  }));

  return (
    <div className="page-shell">
      <div className="page-glow page-glow-left" />
      <div className="page-glow page-glow-right" />
      <NavBar
        language={language}
        onLanguageChange={setLanguage}
        labels={copy.nav}
        propertyName={copy.propertyName}
        propertyNativeName={copy.propertyNativeName}
        phone={copy.phone}
      />
      <main>
        <HeroSection content={copy.hero} image={images.hero} />
        <AboutSection content={copy.about} images={images.about} accentImage={images.view} />
        <HighlightsSection content={copy.highlights} />
        <GallerySection content={copy.gallery} images={images.gallery} onOpen={setLightboxIndex} />
        <ReviewsSection content={copy.reviews} items={localizedReviews} />
        <ContactSection content={copy.contact} image={images.contact} phone={copy.phone} />
      </main>
      <Footer content={copy.footer} phone={copy.phone} propertyName={copy.propertyName} />

      {activeLightboxImage ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close preview"
            onClick={() => setLightboxIndex(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow-left"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((current) => (current - 1 + images.gallery.length) % images.gallery.length);
            }}
          >
            ‹
          </button>
          <figure className="lightbox-frame" onClick={(event) => event.stopPropagation()}>
            <img src={activeLightboxImage.src} alt={activeLightboxImage.alt} />
            <figcaption>{activeLightboxImage.alt}</figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow-right"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((current) => (current + 1) % images.gallery.length);
            }}
          >
            ›
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default App;
