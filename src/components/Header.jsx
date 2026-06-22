import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

export const Header = ({ currentSection, setCurrentSection }) => {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section) => {
    setCurrentSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: t.nHome, icon: 'fa-home' },
    { id: 'about', label: t.nAbout, icon: 'fa-info-circle' },
    { id: 'faculty', label: t.nFaculty, icon: 'fa-chalkboard-user' },
    { id: 'gallery', label: t.nGallery, icon: 'fa-images' },
    { id: 'notices', label: t.nNotices, icon: 'fa-newspaper' },
    { id: 'study', label: t.nStudy, icon: 'fa-book-open' },
    { id: 'tour', label: t.nTour, icon: 'fa-video' },
    { id: 'contact', label: t.nContact, icon: 'fa-phone' },
  ];

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <i className="fas fa-landmark"></i>
            <span>{t.topbarText}</span>
          </div>
          <div>
            <a href="#"><i className="fas fa-globe"></i> Karnataka.gov.in</a>
            <a href="#"><i className="fas fa-phone-alt"></i> 1800-123-4567</a>
          </div>
        </div>
      </div>

      {/* SITE HEADER */}
      <header className="site-header">
        <div className="header-inner">
          <div className="school-brand" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
            <div className="emblem">
              <img 
                src="/gov_in (1).png" 
                alt="Karnataka State Emblem" 
                style={{ width: '60px', height: '60px', objectFit: 'contain' }} 
              />
            </div>
            <div className="brand-text">
              <h1>{t.schoolName}</h1>
              <p>{t.schoolLoc}</p>
              <small>{t.schoolAffil}</small>
            </div>
          </div>
          <div className="header-actions">
            <button className="hdr-btn" onClick={toggleTheme}>
              <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button className="hdr-btn orange" onClick={toggleLanguage}>
              <i className="fas fa-language"></i> <span>{t.langLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-inner" style={{ maxWidth: '1280px', margin: 'auto' }}>
          <button 
            className="mobile-nav-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
          <div className={`nav-links-wrap ${mobileMenuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`nav-link ${currentSection === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                style={{ cursor: 'pointer' }}
              >
                <i className={`fas ${item.icon}`}></i> <span className="nt">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};
