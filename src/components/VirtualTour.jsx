import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const VirtualTour = () => {
  const { t, language } = useLanguage();

  return (
    <div className="section active" id="tour-section">
      <div className="sec-head-box">
        <div className="sec-head-inner">
          <span className="sec-label">{t.tourBadge}</span>
          <h2 className="sec-title">{t.tourTitle}</h2>
          <p className="sec-sub">{t.tourSub}</p>
        </div>
      </div>

      <div className="virtual-tour-box">
        <iframe 
          src="https://www.youtube.com/embed/TBalVhK9qoY" 
          title="School Virtual Tour" 
          allowFullScreen
          style={{ width: '100%', height: '100%', border: 'none', borderRadius: '18px' }}
        ></iframe>
      </div>

      {/* Info cards below video */}
      <div className="tour-info-grid">
        <div className="tour-info-card">
          <div className="tour-info-icon" style={{ background: '#e8f4ff', color: '#003366' }}>
            <i className="fas fa-school"></i>
          </div>
          <h4>{language === 'kn' ? 'ಆಧುನಿಕ ಆವರಣ' : 'Modern Campus'}</h4>
          <p>
            {language === 'kn' 
              ? 'ವಿಶಾಲವಾದ ತರಗತಿ ಕೊಠಡಿಗಳು, ಗ್ರಂಥಾಲಯ, ಕಂಪ್ಯೂಟರ್ ಪ್ರಯೋಗಾಲಯ ಮತ್ತು ಆಟದ ಮೈದಾನವನ್ನು ಹೊಂದಿರುವ ಸುಸಜ್ಜಿತ ಆವರಣ.'
              : 'Spacious classrooms, library, computer lab and playground spread across a well-maintained campus.'}
          </p>
        </div>

        <div className="tour-info-card">
          <div className="tour-info-icon" style={{ background: '#fff4e8', color: '#b8860b' }}>
            <i className="fas fa-map-marker-alt"></i>
          </div>
          <h4>{language === 'kn' ? 'ಸ್ಥಳ' : 'Location'}</h4>
          <p>
            {language === 'kn'
              ? 'ಗಂಗೋನಹಳ್ಳಿ, ಮಾಗಡಿ ತಾಲ್ಲೂಕು, ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ — ಸುತ್ತಮುತ್ತಲಿನ ಹಳ್ಳಿಗಳಿಂದ ಸುಲಭ ಸಂಚಾರ ವ್ಯವಸ್ಥೆ.'
              : 'Gangonahalli, Magadi Taluk, Bengaluru Rural — easily accessible from surrounding villages.'}
          </p>
        </div>

        <div className="tour-info-card">
          <div className="tour-info-icon" style={{ background: '#e8fff2', color: '#006633' }}>
            <i className="fas fa-leaf"></i>
          </div>
          <h4>{language === 'kn' ? 'ಹಸಿರು ಪರಿಸರ' : 'Green Environment'}</h4>
          <p>
            {language === 'kn'
              ? 'ಕಲಿಕೆ, ಸೃಜನಶೀಲತೆ ಮತ್ತು ಸಮಗ್ರ ಬೆಳವಣಿಗೆಗೆ ಪೂರಕವಾದ ಶಾಂತ ಮತ್ತು ಹಸಿರು ಪರಿಸರ.'
              : 'A peaceful, green school environment that fosters focus, creativity and holistic learning.'}
          </p>
        </div>
      </div>
    </div>
  );
};
