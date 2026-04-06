import React from 'react';
import LanguageToggle from './LanguageToggle';

function NavBar({
  language,
  onLanguageChange,
  labels,
  propertyName,
  propertyNativeName,
  phone,
}) {
  const links = [
    { label: labels.home, href: '#top' },
    { label: labels.about, href: '#about' },
    { label: labels.gallery, href: '#gallery' },
    { label: labels.reviews, href: '#reviews' },
    { label: labels.contact, href: '#contact' },
  ];

  return (
    <header className="site-header">
      <div className="container nav-bar">
        <a className="brand-mark" href="#top" aria-label={propertyName}>
          <span>{propertyName}</span>
          <small>{propertyNativeName}</small>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageToggle language={language} onChange={onLanguageChange} />
          <a className="nav-cta" href={`tel:${phone}`}>
            {labels.call}
          </a>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
