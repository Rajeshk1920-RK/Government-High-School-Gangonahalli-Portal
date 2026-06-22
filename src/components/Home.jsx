import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../supabaseClient';

const heroImages = [
  "images/p2.jpeg",
  "images/p3.jpeg",
  "images/WhatsApp Image 2026-05-13 at 12.31.33 PM (1).jpeg" // converted extension to jpeg for consistency if needed, wait, let's keep exact string from script.js
];

// In script.js it is:
// "images/WhatsApp Image 2026-05-13 at 12.31.33 PM (1).jpg"
// Let's use the exact filename from script.js! Or let's check if the file matches.
// Actually, let's use:
// "images/WhatsApp Image 2026-05-13 at 12.31.33 PM (1).jpg"

const staticNotices = [
  {
    date: '15 May 2025',
    tag: 'Admission', tagKn: 'ಪ್ರವೇಶ',
    title: 'Admissions Open for Academic Year 2025-26',
    titleKn: '2025-26ನೇ ಶೈಕ್ಷಣಿಕ ಸಾಲಿಗೆ ಪ್ರವೇಶ ಆರಂಭ',
    desc: 'Admissions are now open for Classes 8, 9 and 10 for the academic year 2025-26. Parents must submit Transfer Certificate, Aadhaar card, caste certificate and previous year mark sheet. Contact the school office between 10:00 AM and 4:00 PM on working days.',
    descKn: '2025-26ನೇ ಶೈಕ್ಷಣಿಕ ಸಾಲಿಗೆ 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಗಳಿಗೆ ಪ್ರವೇಶ ತೆರೆದಿದೆ. ಪಾಲಕರು ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ, ಆಧಾರ್ ಕಾರ್ಡ್, ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ ಸಲ್ಲಿಸಬೇಕು. ಕಾರ್ಯ ದಿನಗಳಂದು ಬೆಳಿಗ್ಗೆ 10:00 ರಿಂದ ಸಂಜೆ 4:00 ರ ನಡುವೆ ಶಾಲಾ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.'
  },
  {
    date: '20 May 2025',
    tag: 'Result', tagKn: 'ಫಲಿತಾಂಶ',
    title: 'SSLC 2024-25 Result — GHS Gangonahalli Achieves 100% Pass',
    titleKn: 'SSLC 2024-25 ಫಲಿತಾಂಶ — ಜಿಎಚ್ಎಸ್ ಗಂಗೋನಹಳ್ಳಿ 100% ಫಲಿತಾಂಶ ಸಾಧನೆ',
    desc: 'We are proud to announce that Government High School Gangonahalli has secured 100% pass result in the SSLC Board Examinations 2024-25 conducted by KSEEB. Heartfelt congratulations to all students, parents and teaching staff.',
    descKn: 'KSEEB ನಡೆಸಿದ SSLC ಮಂಡಳಿ ಪರೀಕ್ಷೆ 2024-25ರಲ್ಲಿ ಜಿಎಚ್ಎಸ್ ಗಂಗೋನಹಳ್ಳಿ 100% ಫಲಿತಾಂಶ ಸಾಧಿಸಿದೆ ಎಂದು ತಿಳಿಸಲು ಹರ್ಷಪಡುತ್ತೇವೆ. ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು, ಪಾಲಕರು ಮತ್ತು ಶಿಕ್ಷಕ ಸಿಬ್ಬಂದಿಗೆ ಹಾರ್ದಿಕ ಅಭಿನಂದನೆಗಳು.'
  },
  {
    date: '1 Jun 2025',
    tag: 'Exam', tagKn: 'ಪರೀಕ್ಷೆ',
    title: 'SSLC Supplementary Examination 2025 — Schedule Released',
    titleKn: 'SSLC ಪೂರಕ ಪರೀಕ್ಷೆ 2025 — ವೇಳಾಪಟ್ಟಿ ಬಿಡುಗಡೆ',
    desc: 'KSEEB has released the supplementary examination schedule for SSLC 2025. Eligible students must collect their hall tickets from the school office and report at the exam centre as per the timetable. No student will be permitted without hall ticket.',
    descKn: 'KSEEB SSLC 2025 ಪೂರಕ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ ಬಿಡುಗಡೆ ಮಾಡಿದೆ. ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಕಚೇರಿಯಿಂದ ಹಾಜರಾತಿ ಚೀಟಿ ಪಡೆದು ವೇಳಾಪಟ್ಟಿಯಂತೆ ಪರೀಕ್ಷಾ ಕೇಂದ್ರದಲ್ಲಿ ಹಾಜರಾಗಬೇಕು. ಹಾಜರಾತಿ ಚೀಟಿ ಇಲ್ಲದೆ ಯಾವ ವಿದ್ಯಾರ್ಥಿಯನ್ನೂ ಅನುಮತಿಸಲಾಗುವುದಿಲ್ಲ.'
  },
  {
    date: '5 Jun 2025',
    tag: 'Scholarship', tagKn: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ',
    title: 'Pre-Matric Scholarship 2025-26 — Applications Invited',
    titleKn: 'ಪ್ರಿ-ಮ್ಯಾಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿ ವೇತನ 2025-26 — ಅರ್ಜಿ ಆಹ್ವಾನ',
    desc: 'Applications are invited from SC, ST and OBC students of Classes 8, 9 and 10 for Pre-Matric Scholarship 2025-26 under the Karnataka State Scholarship Portal. Last date for submission: 31st July 2025. Students must apply through the school office.',
    descKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಪೋರ್ಟಲ್ ಅಡಿ 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಯ SC, ST ಮತ್ತು OBC ವಿದ್ಯಾರ್ಥಿಗಳಿಂದ ಪ್ರಿ-ಮ್ಯಾಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿ ವೇತನ 2025-26 ಅರ್ಜಿ ಆಹ್ವಾನಿಸಲಾಗಿದೆ. ಸಲ್ಲಿಕೆ ಕೊನೆಯ ದಿನ: ಜುಲೈ 31, 2025. ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಕಚೇರಿ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು.'
  }
];

export const Home = ({ setCurrentSection }) => {
  const { t, language } = useLanguage();
  const [heroIndex, setHeroIndex] = useState(0);
  const [notices, setNotices] = useState([]);
  const [loadingNotices, setLoadingNotices] = useState(true);
  const heroTimerRef = useRef(null);

  // Hero Background Slideshow
  useEffect(() => {
    heroTimerRef.current = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => {
      if (heroTimerRef.current) clearInterval(heroTimerRef.current);
    };
  }, []);

  // Fetch notices
  useEffect(() => {
    const fetchNotices = async () => {
      setLoadingNotices(true);
      try {
        const { data, error } = await supabase
          .from('notices')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          const formatted = data.map(n => ({
            title: n.title,
            titleKn: n.title_kn || n.title,
            desc: n.description || '',
            descKn: n.description_kn || n.description || '',
            tag: n.tag || 'New',
            tagKn: n.tag || 'New',
            date: new Date(n.created_at).toLocaleDateString('en-IN')
          }));
          setNotices(formatted.slice(0, 4));
        } else {
          setNotices(staticNotices);
        }
      } catch (e) {
        setNotices(staticNotices);
      } finally {
        setLoadingNotices(false);
      }
    };
    fetchNotices();
  }, []);

  const handleNavClick = (section) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="section active" id="home-section">
      {/* HERO */}
      <div className="hero">
        <div className="hero-bg" id="heroBg">
          {heroImages.map((src, index) => (
            <div
              key={index}
              className="slide-layer"
              style={{
                backgroundImage: `url('/${src}')`,
                opacity: index === heroIndex ? 1 : 0,
                transition: 'opacity 1s ease-in-out',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            ></div>
          ))}
        </div>
        <div className="hero-content" style={{ zIndex: 1 }}>
          <div className="hero-badge">
            <i className="fas fa-award"></i> <span>{t.hBadge}</span>
          </div>
          <h1 dangerouslySetInnerHTML={{ __html: t.hTitle }}></h1>
          <h2>{t.hSub}</h2>
          <p>{t.hDesc}</p>
          <div className="stats-row">
            <div className="stat-box">
              <div className="stat-num">86+</div>
              <div className="stat-lbl">{t.s1}</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">8</div>
              <div className="stat-lbl">{t.s2}</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">100%</div>
              <div className="stat-lbl">{t.s3}</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">1965</div>
              <div className="stat-lbl">{t.s4}</div>
            </div>
          </div>
          <div className="hero-btns">
            <button className="hero-btn primary" onClick={() => handleNavClick('about')}>
              <i className="fas fa-info-circle"></i> <span>{t.hBtn1}</span>
            </button>
            <button className="hero-btn secondary" onClick={() => handleNavClick('tour')}>
              <i className="fas fa-play-circle"></i> <span>{t.hBtn2}</span>
            </button>
          </div>
        </div>
      </div>

      {/* HOME CARDS */}
      <div className="home-cards">
        <div className="home-card" onClick={() => handleNavClick('study')} style={{ cursor: 'pointer' }}>
          <div className="card-icon" style={{ background: '#fff4e8', color: '#e65c00' }}>
            <i className="fas fa-book-open"></i>
          </div>
          <h3>{t.hc1Title}</h3>
          <p>{t.hc1Desc}</p>
          <div className="card-arrow">
            {t.ca1} <i className="fas fa-arrow-right"></i>
          </div>
        </div>
        
        <div className="home-card" onClick={() => handleNavClick('notices')} style={{ cursor: 'pointer' }}>
          <div className="card-icon" style={{ background: '#e8f4ff', color: '#003366' }}>
            <i className="fas fa-newspaper"></i>
          </div>
          <h3>{t.hc2Title}</h3>
          <p>{t.hc2Desc}</p>
          <div className="card-arrow">
            {t.ca2} <i className="fas fa-arrow-right"></i>
          </div>
        </div>

        <div className="home-card" onClick={() => handleNavClick('faculty')} style={{ cursor: 'pointer' }}>
          <div className="card-icon" style={{ background: '#e8fff2', color: '#006633' }}>
            <i className="fas fa-users"></i>
          </div>
          <h3>{t.hc3Title}</h3>
          <p>{t.hc3Desc}</p>
          <div className="card-arrow">
            {t.ca3} <i className="fas fa-arrow-right"></i>
          </div>
        </div>
      </div>

      {/* NOTICES PREVIEW */}
      <div className="notices-preview">
        <div className="notices-preview-header">
          <div className="notices-preview-header-left">
            <div className="notices-preview-icon">
              <i className="fas fa-bullhorn"></i>
            </div>
            <div>
              <h3>{t.npHead}</h3>
              <p>{t.npSub}</p>
            </div>
          </div>
          <div className="np-live-badge">
            <div className="np-live-dot"></div>
            <span>Live</span>
          </div>
        </div>

        <div className="notices-list-body">
          {loadingNotices ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <i className="fas fa-spinner fa-spin"></i> Loading...
            </div>
          ) : (
            <div className="notices-list">
              {notices.map((n, i) => (
                <div key={i} className="notice-item">
                  <div className="notice-index">{String(i + 1).padStart(2, '0')}</div>
                  <div className="notice-body">
                    <div className="notice-meta-row">
                      <span className="notice-tag">
                        <i className="fas fa-tag"></i> {language === 'kn' ? n.tagKn : n.tag}
                      </span>
                      <span className="notice-date">
                        <i className="fas fa-calendar-alt"></i> {n.date}
                      </span>
                    </div>
                    <h4 className="notice-title">{language === 'kn' ? n.titleKn : n.title}</h4>
                    <p className="notice-desc">{language === 'kn' ? n.descKn : n.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="notices-preview-footer">
          <span className="np-count-text">
            {language === 'kn' ? `ಇತ್ತೀಚಿನ ಸೂಚನೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ` : `Showing latest notices`}
          </span>
          <button className="view-all-btn" onClick={() => handleNavClick('notices')}>
            <i className="fas fa-list-ul"></i> <span>{t.npBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
