import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer = ({ setCurrentSection }) => {
  const { t } = useLanguage();

  const handleLinkClick = (section) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h3>{t.fSchool}</h3>
          <p>{t.fDesc}</p>
          <div className="footer-badge-stamp">
            <i className="fas fa-certificate"></i> {t.fStamp}
          </div>
        </div>

        <div className="footer-col">
          <h3>{t.fQL}</h3>
          <ul className="footer-links">
            <li><a onClick={() => handleLinkClick('home')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nHome}</a></li>
            <li><a onClick={() => handleLinkClick('about')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nAbout}</a></li>
            <li><a onClick={() => handleLinkClick('faculty')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nFaculty}</a></li>
            <li><a onClick={() => handleLinkClick('gallery')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nGallery}</a></li>
            <li><a onClick={() => handleLinkClick('notices')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nNotices}</a></li>
            <li><a onClick={() => handleLinkClick('study')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nStudy}</a></li>
            <li><a onClick={() => handleLinkClick('tour')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nTour}</a></li>
            <li><a onClick={() => handleLinkClick('contact')} style={{ cursor: 'pointer' }}><i className="fas fa-angle-right"></i> {t.nContact}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>{t.nContact}</h3>
          <p className="footer-contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <span>{t.addrVal}</span>
          </p>
          <p className="footer-contact-item">
            <i className="fas fa-phone-alt"></i>
            <span dangerouslySetInnerHTML={{ __html: t.phoneVal }}></span>
          </p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>{t.fCopyright}</p>
          <div className="footer-bottom-links">
            <a onClick={() => handleLinkClick('contact')} style={{ cursor: 'pointer' }}>Support</a>
            <span>·</span>
            <a onClick={() => {
              // Open login popup or route
              const loginBtn = document.getElementById('login-trigger');
              if (loginBtn) loginBtn.click();
            }} style={{ cursor: 'pointer' }}>Admin Login</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
