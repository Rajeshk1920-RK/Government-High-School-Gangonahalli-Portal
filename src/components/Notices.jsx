import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../supabaseClient';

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
  },
  {
    date: '10 Jun 2025',
    tag: 'Event', tagKn: 'ಕಾರ್ಯಕ್ರಮ',
    title: 'Independence Day & Annual Day Celebrations — 15 August 2025',
    titleKn: 'ಸ್ವಾತಂತ್ರ್ಯ ದಿನ ಮತ್ತು ವಾರ್ಷಿಕ ದಿನಾಚರಣೆ — 15 ಆಗಸ್ಟ್ 2025',
    desc: 'Independence Day and Annual Day celebrations will be held on 15th August 2025 at school premises. Flag hoisting at 8:00 AM. Cultural programmes, prize distribution and parent meeting to follow. All students, parents and alumni are cordially invited.',
    descKn: '15 ಆಗಸ್ಟ್ 2025 ರಂದು ಶಾಲಾ ಆವರಣದಲ್ಲಿ ಸ್ವಾತಂತ್ರ್ಯ ದಿನ ಮತ್ತು ವಾರ್ಷಿಕ ದಿನಾಚರಣೆ ನಡೆಯಲಿದೆ. ಬೆಳಿಗ್ಗೆ 8:00 ಗಂಟೆಗೆ ಧ್ವಜಾರೋಹಣ. ನಂತರ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ, ಬಹುಮಾನ ವಿತರಣೆ ಮತ್ತು ಪಾಲಕ ಸಭೆ. ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು, ಪಾಲಕರು ಮತ್ತು ಹಳೆ ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಆದರದಿಂದ ಆಮಂತ್ರಿಸಲಾಗಿದೆ.'
  },
  {
    date: '18 Jun 2025',
    tag: 'Important', tagKn: 'ಮಹತ್ವದ',
    title: 'Mid-Term Examination Schedule — September 2025',
    titleKn: 'ಮಧ್ಯ-ಅವಧಿ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ — ಸೆಪ್ಟೆಂಬರ್ 2025',
    desc: 'Mid-term examinations for Classes 8, 9 and 10 will be conducted in September 2025. Detailed timetable will be displayed on the school notice board. Students are advised to complete portions as per the syllabus and prepare accordingly.',
    descKn: '8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಗಳ ಮಧ್ಯ-ಅವಧಿ ಪರೀಕ್ಷೆ ಸೆಪ್ಟೆಂಬರ್ 2025ರಲ್ಲಿ ನಡೆಯಲಿದೆ. ವಿಸ್ತೃತ ವೇಳಾಪಟ್ಟಿ ಶಾಲಾ ಸೂಚನಾ ಫಲಕದಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲಾಗುವುದು. ವಿದ್ಯಾರ್ಥಿಗಳು ಪಠ್ಯಕ್ರಮದ ಪ್ರಕಾರ भागಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಸಿದ್ಧರಾಗಬೇಕು.'
  },
  {
    date: '22 Jun 2025',
    tag: 'New', tagKn: 'ಹೊಸದು',
    title: 'Free Uniform Distribution Under Karnataka Govt. Scheme 2025-26',
    titleKn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಯೋಜನೆ 2025-26 ಅಡಿ ಉಚಿತ ಸಮವಸ್ತ್ರ ವಿತರಣೆ',
    desc: 'Free school uniforms will be distributed to all enrolled students of Classes 8, 9 and 10 under the Karnataka Government Scheme 2025-26. Students must be present on the distribution date with their school ID. Notice for distribution date to follow.',
    descKn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಯೋಜನೆ 2025-26 ಅಡಿ 8, 9 ಮತ್ತು 10ನೇ ತರಗತಿಯ ಎಲ್ಲಾ ದಾಖಲಾದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಶಾಲಾ ಸಮವಸ್ತ್ರ ವಿತರಿಸಲಾಗುವುದು. ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಗುರುತಿನ ಚೀಟಿಯೊಂದಿಗೆ ವಿತರಣಾ ದಿನದಂದು ಹಾಜರಿರಬೇಕು. ವಿತರಣಾ ದಿನಾಂಕದ ಸೂಚನೆ ಮುಂದೆ ತಿಳಿಸಲಾಗುವುದು.'
  }
];

export const Notices = () => {
  const { t, language } = useLanguage();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      setLoading(true);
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
          setNotices(formatted);
        } else {
          setNotices(staticNotices);
        }
      } catch (e) {
        setNotices(staticNotices);
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, [language]);

  return (
    <div className="section active" id="notices-section">
      <div className="sec-head-box">
        <div className="sec-head-inner">
          <span className="sec-label">{t.notBadge}</span>
          <h2 className="sec-title">{t.notTitle}</h2>
          <p className="sec-sub">{t.notSub}</p>
        </div>
      </div>

      <div className="notices-preview" style={{ maxWidth: '1000px', margin: '0 auto 40px auto' }}>
        <div className="notices-preview-header">
          <div className="notices-preview-header-left">
            <div className="notices-preview-icon">
              <i className="fas fa-newspaper"></i>
            </div>
            <div>
              <h3>{language === 'kn' ? 'ಎಲ್ಲಾ ಸೂಚನಾ ಫಲಕ' : 'All Notices & Circulars'}</h3>
              <p>{language === 'kn' ? 'ಸರ್ಕಾರ ಮತ್ತು ಶಾಲೆಯಿಂದ ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು' : 'Official releases from School & Gov'}</p>
            </div>
          </div>
          <div className="np-live-badge">
            <div className="np-live-dot"></div>
            <span>{language === 'kn' ? 'ಲೈವ್' : 'Live'}</span>
          </div>
        </div>

        <div className="notices-list-body" style={{ maxHeight: 'none' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '30px' }}>
              <i className="fas fa-spinner fa-spin fa-2x"></i>
              <p style={{ marginTop: '10px' }}>Loading announcements...</p>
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
      </div>
    </div>
  );
};
