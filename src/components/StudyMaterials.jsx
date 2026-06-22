import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../supabaseClient';

const initialStudyData = {
  '8': [
    { subject: 'Kannada', subjectKn: 'ಕನ್ನಡ', icon: 'fa-language', color: '#e65c00', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್', icon: 'fa-pen-nib', color: '#0a4a8c', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Hindi', subjectKn: 'ಹಿಂದಿ', icon: 'fa-book', color: '#b5451b', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Mathematics', subjectKn: 'ಗಣಿತ', icon: 'fa-calculator', color: '#003366', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ', icon: 'fa-flask', color: '#006633', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ', icon: 'fa-globe', color: '#5a3e9b', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Physical Education', subjectKn: 'ದೈಹಿಕ ಶಿಕ್ಷಣ', icon: 'fa-running', color: '#c4001a', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' }
  ],
  '9': [
    { subject: 'Kannada', subjectKn: 'ಕನ್ನಡ', icon: 'fa-language', color: '#e65c00', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್', icon: 'fa-pen-nib', color: '#0a4a8c', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Hindi', subjectKn: 'ಹಿಂದಿ', icon: 'fa-book', color: '#b5451b', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Mathematics', subjectKn: 'ಗಣಿತ', icon: 'fa-calculator', color: '#003366', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ', icon: 'fa-flask', color: '#006633', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ', icon: 'fa-globe', color: '#5a3e9b', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Physical Education', subjectKn: 'ದೈಹಿಕ ಶಿಕ್ಷಣ', icon: 'fa-running', color: '#c4001a', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' }
  ],
  '10': [
    { subject: 'Kannada', subjectKn: 'ಕನ್ನಡ', icon: 'fa-language', color: '#e65c00', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್', icon: 'fa-pen-nib', color: '#0a4a8c', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Hindi', subjectKn: 'ಹಿಂದಿ', icon: 'fa-book', color: '#b5451b', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Mathematics', subjectKn: 'ಗಣಿತ', icon: 'fa-calculator', color: '#003366', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ', icon: 'fa-flask', color: '#006633', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ', icon: 'fa-globe', color: '#5a3e9b', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' },
    { subject: 'Physical Education', subjectKn: 'ದೈಹಿಕ ಶಿಕ್ಷಣ', icon: 'fa-running', color: '#c4001a', book1Url: '', book2Url: '', qp1Url: '', qp2Url: '' }
  ]
};

export const StudyMaterials = () => {
  const { t, language } = useLanguage();
  const [activeClass, setActiveClass] = useState('10');
  const [studyData, setStudyData] = useState(initialStudyData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudyMaterials = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('study_materials')
          .select('*')
          .order('class_num', { ascending: true });

        if (!error && data && data.length > 0) {
          // Clone the default structure
          const dataCopy = JSON.parse(JSON.stringify(initialStudyData));

          // Merge database links
          data.forEach(item => {
            const cls = String(item.class_num);
            if (dataCopy[cls]) {
              const matchedSubject = dataCopy[cls].find(s => 
                s.subject.toLowerCase() === item.subject.toLowerCase()
              );
              if (matchedSubject) {
                if (item.material_type === 'textbook') {
                  matchedSubject.book1Url = item.file_url;
                } else if (item.material_type === 'textbook2') {
                  matchedSubject.book2Url = item.file_url;
                } else if (item.material_type === 'qp_prev') {
                  matchedSubject.qp1Url = item.file_url;
                } else if (item.material_type === 'qp_model') {
                  matchedSubject.qp2Url = item.file_url;
                }
              }
            }
          });
          setStudyData(dataCopy);
        }
      } catch (e) {
        console.warn('Error loading study materials from Supabase:', e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudyMaterials();
  }, []);

  const renderDownloadButton = (url) => {
    if (url) {
      return (
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="sdl-btn sdl-btn-active"
        >
          <i className="fas fa-download"></i> <span>{t.dlLabel}</span>
        </a>
      );
    }
    return (
      <span className="sdl-btn sdl-btn-soon">
        <i className="fas fa-clock"></i> <span>{t.soonLabel}</span>
      </span>
    );
  };

  const currentClassData = studyData[activeClass] || [];

  return (
    <div className="section active" id="study-section">
      <div className="sec-head-box">
        <div className="sec-head-inner">
          <span className="sec-label">{t.studyBadge}</span>
          <h2 className="sec-title">{t.studyTitle}</h2>
          <p className="sec-sub">{t.studySub}</p>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: 'auto', padding: '0 20px 40px 20px' }}>
        {/* Class Selection Tabs */}
        <div className="study-tabs" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
          {['10', '9', '8'].map((cls) => (
            <button
              key={cls}
              className={`class-tab ${activeClass === cls ? 'active' : ''}`}
              onClick={() => setActiveClass(cls)}
              style={{
                padding: '12px 30px',
                borderRadius: '30px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'Outfit, sans-serif'
              }}
            >
              <i className="fas fa-graduation-cap" style={{ marginRight: '8px' }}></i>
              {t[`class${cls}`] || `Class ${cls}`}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <i className="fas fa-spinner fa-spin fa-2x"></i>
            <p style={{ marginTop: '10px' }}>Loading materials...</p>
          </div>
        ) : (
          <div className="smc-block">
            <div className="smc-class-header">
              <div className="smc-class-title">
                <div className="smc-class-badge">
                  <i className="fas fa-graduation-cap"></i>
                  <span>{t.classLabel} {activeClass}</span>
                </div>
                <span className="smc-subject-count">
                  {currentClassData.length} {t.subjectsCountLabel}
                </span>
              </div>
            </div>

            <div className="smc-subjects-list">
              {currentClassData.map((s, index) => {
                const name = language === 'kn' ? s.subjectKn : s.subject;
                return (
                  <div className="smc-subject-row" key={index} style={{ '--si': index }}>
                    <div className="smc-subject-label" style={{ '--subj-color': s.color }}>
                      <div className="smc-icon" style={{ background: `${s.color}20`, color: s.color }}>
                        <i className={`fas ${s.icon}`}></i>
                      </div>
                      <span className="smc-subj-name">{name}</span>
                    </div>

                    <div className="smc-downloads">
                      {/* Textbooks */}
                      <div className="smc-group">
                        <div className="smc-group-label">
                          <i className="fas fa-book-open"></i> {t.bookLabel}
                        </div>
                        <div className="smc-btns-row">
                          <div className="smc-dl-item">
                            <span className="smc-dl-tag smc-tag-book">{t.part1Label}</span>
                            {renderDownloadButton(s.book1Url)}
                          </div>
                          <div className="smc-dl-item">
                            <span className="smc-dl-tag smc-tag-book">{t.part2Label}</span>
                            {renderDownloadButton(s.book2Url)}
                          </div>
                        </div>
                      </div>

                      <div className="smc-divider"></div>

                      {/* Question Papers */}
                      <div className="smc-group">
                        <div className="smc-group-label">
                          <i className="fas fa-file-alt"></i> {t.qpLabel}
                        </div>
                        <div className="smc-btns-row">
                          <div className="smc-dl-item">
                            <span className="smc-dl-tag smc-tag-qp">{t.prevLabel}</span>
                            {renderDownloadButton(s.qp1Url)}
                          </div>
                          <div className="smc-dl-item">
                            <span className="smc-dl-tag smc-tag-qp">{t.modelLabel}</span>
                            {renderDownloadButton(s.qp2Url)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
