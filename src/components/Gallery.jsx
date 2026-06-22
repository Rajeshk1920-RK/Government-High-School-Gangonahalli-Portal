import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../supabaseClient';

const staticGallery = [
  { src: 'images/p2.jpeg', caption: 'School Campus', captionKn: 'ಶಾಲಾ ಆವರಣ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.29.51 PM.jpeg', caption: 'School Activities', captionKn: 'ಶಾಲಾ ಚಟುವಟಿಕೆಗಳು' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.29.58 PM.jpeg', caption: 'Classroom Session', captionKn: 'ತರಗತಿ ಕೊಠಡಿ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.14 PM.jpeg', caption: 'Students', captionKn: 'ವಿದ್ಯಾರ್ಥಿಗಳು' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.15 PM.jpeg', caption: 'Classroom', captionKn: 'ತರಗತಿ ಕೊಠಡಿ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.16 PM (1).jpeg', caption: 'Science Lab', captionKn: 'ವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.16 PM.jpeg', caption: 'Library', captionKn: 'ಗ್ರಂಥಾಲಯ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.17 PM (1).jpeg', caption: 'Sports Ground', captionKn: 'ಕ್ರೀಡಾಂಗಣ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.17 PM.jpeg', caption: 'Mid-Day Meals', captionKn: 'ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಊಟ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.25 PM (1).jpeg', caption: 'Exhibition', captionKn: 'ಪ್ರದರ್ಶನ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.25 PM.jpeg', caption: 'Students Group', captionKn: 'ವಿದ್ಯಾರ್ಥಿಗಳ ಗುಂಪು' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.26 PM (1).jpeg', caption: 'Computer Lab', captionKn: 'ಕಂಪ್ಯೂಟರ್ ಲ್ಯಾಬ್' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.26 PM.jpeg', caption: 'School Entrance', captionKn: 'ಶಾಲಾ ಪ್ರವೇಶದ್ವಾರ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.27 PM (1).jpeg', caption: 'Function', captionKn: 'ಕಾರ್ಯಕ್ರಮ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.27 PM.jpeg', caption: 'Cultural Event', captionKn: 'ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.28 PM.jpeg', caption: 'Classroom Learning', captionKn: 'ತರಗತಿಯಲ್ಲಿ ಕಲಿಕೆ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.29 PM (1).jpeg', caption: 'Students Activities', captionKn: 'ವಿದ್ಯಾರ್ಥಿ ಚಟುವಟಿಕೆಗಳು' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.29 PM.jpeg', caption: 'Independence Day', captionKn: 'ಸ್ವಾತಂತ್ರ್ಯ ದಿನಾಚರಣೆ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.30 PM (1).jpeg', caption: 'Annual Day', captionKn: 'ವಾರ್ಷಿಕ ದಿನಾಚರಣೆ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.52 PM.jpeg', caption: 'Staff Room', captionKn: 'ಶಿಕ್ಷಕರ ಕೊಠಡಿ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.51 PM (1).jpeg', caption: 'Garden', captionKn: 'ಶಾಲಾ ತೋಟ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.47 PM.jpeg', caption: 'Playground', captionKn: 'ಆಟದ ಮೈದಾನ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.46 PM.jpeg', caption: 'Classroom Interaction', captionKn: 'ತರಗತಿಯ ಸಂವಾದ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.46 PM (1).jpeg', caption: 'Lab Experiments', captionKn: 'ಪ್ರಯೋಗಗಳು' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.45 PM.jpeg', caption: 'Assembly', captionKn: 'ಪ್ರಾರ್ಥನಾ ಸಭೆ' },
  { src: 'images/WhatsApp Image 2026-05-13 at 12.31.44 PM.jpeg', caption: 'Corridor', captionKn: 'ಶಾಲಾ ಕಾರಿಡಾರ್' },
  { src: 'images/p1.jpeg', caption: 'Main Gate', captionKn: 'ಮುಖ್ಯ ದ್ವಾರ' },
  { src: 'images/p3.jpeg', caption: 'Campus View', captionKn: 'ಆವರಣದ ನೋಟ' },
  { src: 'images/p4.jpeg', caption: 'Class Bench', captionKn: 'ತರಗತಿಯ ಬೆಂಚ್' },
  { src: 'images/p5.jpeg', caption: 'Mid-Day Meal Kitchen', captionKn: 'ಬಿಸಿಊಟದ ಅಡುಗೆ ಮನೆ' }
];

export const Gallery = () => {
  const { t, language } = useLanguage();
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('gallery')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          const resolved = await Promise.all(data.map(async img => {
            let displaySrc = img.src;
            if (img.photo_path) {
              try {
                const { data: sd, error: se } = await supabase.storage
                  .from('gallery-images')
                  .createSignedUrl(img.photo_path, 60 * 60);
                if (!se && sd?.signedUrl) displaySrc = sd.signedUrl;
              } catch(e) {
                console.warn('Signed URL error for gallery:', img.caption);
              }
            }
            return {
              src: displaySrc,
              caption: img.caption,
              captionKn: img.caption_kn || img.caption
            };
          }));
          setGallery(resolved);
        } else {
          setGallery(staticGallery);
        }
      } catch (e) {
        setGallery(staticGallery);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, [language]);

  return (
    <div className="section active" id="gallery-section">
      <div className="sec-head-box">
        <div className="sec-head-inner">
          <span className="sec-label">{t.galBadge}</span>
          <h2 className="sec-title">{t.galTitle}</h2>
          <p className="sec-sub">{t.galSub}</p>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <i className="fas fa-spinner fa-spin fa-2x"></i>
          <p style={{ marginTop: '10px' }}>Loading Gallery...</p>
        </div>
      ) : (
        <div className="gallery-container">
          {gallery.map((g, index) => (
            <div className="gallery-card" key={index}>
              <img 
                src={`/${g.src}`} 
                alt={language === 'kn' ? g.captionKn : g.caption} 
                loading="lazy"
                onError={(e) => {
                  // If root absolute / fails, try without slash
                  if (e.target.src.includes('//')) {
                    const parts = e.target.src.split('/');
                    const relative = parts.slice(3).join('/');
                    if (e.target.src !== `/${relative}`) {
                      e.target.src = `/${relative}`;
                      return;
                    }
                  }
                  e.target.src = 'https://placehold.co/400x300?text=Photo';
                }}
              />
              <div className="gallery-overlay">
                <span className="gallery-caption-overlay">
                  {language === 'kn' ? g.captionKn : g.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
