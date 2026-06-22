import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../supabaseClient';

const staticFaculty = [
  {
    name: 'Sri. Noorulla',
    subject: 'Headmaster', subjectKn: 'ಮುಖ್ಯೋಪಾಧ್ಯಾಯರು',
    qualification: 'MA, BEd', qualificationKn: 'MA, BEd,',
    icon: 'fa-user-tie',
    photo: ''
  },
  {
    name: 'Smt. Chandrakalla',
    subject: 'Kannada', subjectKn: 'ಕನ್ನಡ',
    qualification: '', qualificationKn: '',
    icon: 'fa-language',
    photo: ''
  },
  {
    name: 'Sri. Sadashiva sarward ',
    subject: 'English', subjectKn: 'ಇಂಗ್ಲಿಷ್',
    qualification: 'MA, BEd', qualificationKn: 'MA, BEd',
    icon: 'fa-pen-nib',
    photo: "sadashiva.jpg"
  },
  {
    name: 'Sri. Manjunath Achar',
    subject: 'Hindi', subjectKn: 'ಹಿಂದಿ',
    qualification: '', qualificationKn: '',
    icon: 'fa-book',
    photo: ''
  },
  {
    name: 'Sri. Vijay Kumar',
    subject: 'Mathematics', subjectKn: 'ಗಣಿತ',
    qualification: 'MSc, MAd', qualificationKn: 'MSc, MAd',
    icon: 'fa-calculator',
    photo: ''
  },
  {
    name: 'Smt. Sunitha V R ',
    subject: 'Science', subjectKn: 'ವಿಜ್ಞಾನ',
    qualification: 'MSc, BEd', qualificationKn: 'MSc, BEd',
    icon: 'fa-flask',
    photo: ''
  },
  {
    name: 'Sri. Krishnappa',
    subject: 'Social Science', subjectKn: 'ಸಮಾಜ ವಿಜ್ಞಾನ',
    qualification: 'MA, BEd', qualificationKn: 'MA, BEd',
    icon: 'fa-globe',
    photo: ''
  },
  {
    name: 'Sri. Mohamdh Azarh ullah.K',
    subject: 'DPED', subjectKn: 'DPED',
    qualification: '', qualificationKn: '',
    icon: 'fa-globe',
    photo: ''
  }
];

export const Faculty = () => {
  const { t, language } = useLanguage();
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaculty = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('faculty')
          .select('*')
          .order('created_at', { ascending: true });

        if (!error && data && data.length > 0) {
          // Resolve signed URLs or use public URLs
          const list = await Promise.all(data.map(async (f, i) => {
            let displayPhoto = f.photo || '';
            if (f.photo_path) {
              try {
                const { data: sd, error: se } = await supabase.storage
                  .from('faculty-photos')
                  .createSignedUrl(f.photo_path, 60 * 60);
                if (!se && sd?.signedUrl) {
                  displayPhoto = sd.signedUrl;
                }
              } catch(e) {
                console.warn('Signed URL resolve error for faculty:', f.name);
              }
            }
            return {
              name: f.name,
              subject: f.subject || '', 
              subjectKn: f.role_kn || f.subject || '',
              qualification: f.qualification || '', 
              qualificationKn: f.qualification || '',
              employee_id: f.employee_id || String(i + 1).padStart(3, '0'),
              photo: displayPhoto,
              icon: 'fa-user-tie'
            };
          }));
          setFaculty(list);
        } else {
          setFaculty(staticFaculty.map((f, i) => ({
            ...f,
            employee_id: String(i + 1).padStart(3, '0')
          })));
        }
      } catch (e) {
        setFaculty(staticFaculty.map((f, i) => ({
          ...f,
          employee_id: String(i + 1).padStart(3, '0')
        })));
      } finally {
        setLoading(false);
      }
    };
    fetchFaculty();
  }, [language]);

  const subjectLabel = language === 'kn' ? 'ವಿಷಯ' : 'Subject';
  const idLabel = language === 'kn' ? 'ಐಡಿ' : 'ID';
  const qualificationLabel = language === 'kn' ? 'ಅರ್ಹತೆ' : 'Qualification';
  const sloganText = language === 'kn' ? 'ಜ್ಞಾನವೇ ಬಲ — ವಿದ್ಯೆಯೇ ಸೇವೆ' : 'Knowledge is Power — Education is Service';

  return (
    <div className="section active" id="faculty-section">
      <div className="sec-head-box">
        <div className="sec-head-inner">
          <span className="sec-label">{t.facBadge}</span>
          <h2 className="sec-title">{t.facTitle}</h2>
          <p className="sec-sub">{t.facSub}</p>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <i className="fas fa-spinner fa-spin fa-2x"></i>
          <p style={{ marginTop: '10px' }}>Loading Faculty Grid...</p>
        </div>
      ) : (
        <div className="faculty-grid">
          {faculty.map((f, i) => {
            const subject = language === 'kn' ? f.subjectKn : f.subject;
            const qualification = language === 'kn' ? f.qualificationKn : f.qualification;
            
            return (
              <div className="faculty-card" key={i}>
                <div className="faculty-card-top">
                  <div className="id-school-bar">
                    <div className="logo-circle">
                      <i className="fas fa-school" style={{ fontSize: '0.6rem' }}></i>
                    </div>
                    <div className="id-school-name">GHSS Gangonahalli</div>
                  </div>
                  <div className="id-card-label">
                    <span>IDENTITY CARD</span>
                  </div>
                  <div className="id-photo-wrap">
                    <div className="id-photo">
                      {f.photo ? (
                        <img 
                          src={f.photo} 
                          alt={f.name} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <i 
                        className={`fas ${f.icon || 'fa-user-tie'}`} 
                        style={{ display: f.photo ? 'none' : 'flex' }}
                      ></i>
                    </div>
                  </div>
                  <div className="id-name-section">
                    <div className="id-name">{f.name}</div>
                    <div className="id-role">{subject}</div>
                  </div>
                </div>
                <div className="id-body">
                  <div className="id-info-row">
                    <span className="id-info-label">{idLabel} No</span>
                    <span className="id-info-colon">:</span>
                    <span className="id-info-value">#GHSS-{f.employee_id}</span>
                  </div>
                  <div className="id-info-row">
                    <span className="id-info-label">{subjectLabel}</span>
                    <span className="id-info-colon">:</span>
                    <span className="id-info-value">{subject}</span>
                  </div>
                  <div className="id-info-row">
                    <span className="id-info-label">{qualificationLabel}</span>
                    <span className="id-info-colon">:</span>
                    <span className="id-info-value">{qualification || 'N/A'}</span>
                  </div>
                </div>
                <div className="id-slogan">{sloganText}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
