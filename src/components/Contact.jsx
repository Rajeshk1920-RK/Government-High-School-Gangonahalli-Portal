import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const Contact = ({ onAdminClick }) => {
  const { t, language } = useLanguage();

  const staffDirectory = [
    { name: 'Sri. Noorulla', role: t.roleHM, phone: '94814 05667' },
    { name: 'Sri. Manjunath Achar', role: t.roleHindi, phone: '—' },
    { name: 'Sri. Krishnappa', role: t.roleSS, phone: '—' },
    { name: 'Smt. Chandrakalla', role: t.roleKannada, phone: '—' },
    { name: 'Sri. MD Azar', role: t.roleSci, phone: '—' },
    { name: 'Sri. Vijay Kumar', role: t.roleMath, phone: '—' }
  ];

  return (
    <div className="section active" id="contact-section">
      <div className="sec-head-box">
        <div className="sec-head-inner">
          <span className="sec-label">{t.conBadge}</span>
          <h2 className="sec-title">{t.conTitle}</h2>
          <p className="sec-sub">{t.conSub}</p>
        </div>
      </div>

      <div className="contact-grid">
        {/* Contact Details Card */}
        <div className="contact-card">
          <h3>{t.conCard1H}</h3>

          <div className="contact-row">
            <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
            <div>
              <h4>{t.addrHead}</h4>
              <p>{t.addrVal}</p>
            </div>
          </div>

          <div className="contact-row">
            <div className="contact-icon"><i className="fas fa-phone"></i></div>
            <div>
              <h4>{t.phoneHead}</h4>
              <p dangerouslySetInnerHTML={{ __html: t.phoneVal }}></p>
            </div>
          </div>

          <div className="contact-row">
            <div className="contact-icon"><i className="fas fa-envelope"></i></div>
            <div>
              <h4>{t.emailHead}</h4>
              <p>ghsgangonahalli@gmail.com</p>
            </div>
          </div>

          <div className="contact-row">
            <div className="contact-icon"><i className="fas fa-clock"></i></div>
            <div>
              <h4>{t.timingsHead}</h4>
              <p dangerouslySetInnerHTML={{ __html: t.timingsVal }}></p>
            </div>
          </div>

          <div className="map-wrap">
            <iframe
              src="https://maps.google.com/maps?q=13.124222,77.083861&z=17&output=embed"
              width="100%" 
              height="260"
              style={{ border: 0, borderRadius: '18px', display: 'block' }}
              allowFullScreen="" 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GHS Gangonahalli Location"
            ></iframe>
            <a 
              className="map-open-btn" 
              href="https://www.google.com/maps?q=13.124222,77.083861" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <i className="fas fa-directions"></i> Open in Google Maps
            </a>
          </div>
        </div>

        {/* Staff Directory Card */}
        <div className="contact-card">
          <h3>{t.conCard2H}</h3>
          <ul className="staff-contacts">
            {staffDirectory.map((staff, index) => (
              <li key={index}>
                <div>
                  <div className="name">{staff.name}</div>
                  <div className="role">{staff.role}</div>
                </div>
                <span className="phone">{staff.phone}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '28px', padding: '24px', background: 'var(--gray-100)', borderRadius: '16px' }}>
            <h4 style={{ marginBottom: '12px', fontSize: '0.95rem' }}>{t.admEnqHead}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
              {t.admEnqDesc}
            </p>
          </div>
        </div>
      </div>

      {/* Admin Login Button */}
      <div style={{ textAlign: 'center', marginTop: '48px', paddingBottom: '32px' }}>
        <button 
          className="admin-trigger-btn" 
          id="adminLoginTrigger" 
          onClick={onAdminClick}
        >
          <i className="fas fa-shield-alt"></i> Admin Login
        </button>
      </div>
    </div>
  );
};
