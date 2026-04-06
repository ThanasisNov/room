import React from 'react';

function Footer({ content, phone, propertyName }) {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div>
          <p>{propertyName}</p>
          <span>{content.rights}</span>
        </div>
        <a href={`tel:${phone}`}>{phone}</a>
      </div>
    </footer>
  );
}

export default Footer;
