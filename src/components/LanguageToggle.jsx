import React from 'react';

function LanguageToggle({ language, onChange }) {
  return (
    <div className="language-toggle" aria-label="Language selector">
      {['en', 'el'].map((option) => (
        <button
          key={option}
          type="button"
          className={`language-toggle-button ${language === option ? 'is-active' : ''}`}
          onClick={() => onChange(option)}
        >
          {option === 'en' ? 'EN' : 'EL'}
        </button>
      ))}
    </div>
  );
}

export default LanguageToggle;
