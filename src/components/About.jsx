import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const About = () => {
  const { t } = useLanguage();

  return (
    <div className="section active" id="about-section">
      {/* HERO */}
      <div className="about-hero">
        <div>
          <div className="about-badge">
            <i className="fas fa-school"></i>
            <span>{t.aboutBadge}</span>
          </div>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutDesc1}</p>
          <p>{t.aboutDesc2}</p>
        </div>

        {/* STATS */}
        <div className="about-stats-col">
          <div className="astat">
            <div className="astat-num">1965</div>
            <div className="astat-lbl">{t.stat1}</div>
          </div>
          <div className="astat">
            <div className="astat-num">86+</div>
            <div className="astat-lbl">{t.stat2}</div>
          </div>
          <div className="astat">
            <div className="astat-num">8</div>
            <div className="astat-lbl">{t.stat3}</div>
          </div>
          <div className="astat">
            <div className="astat-num">100%</div>
            <div className="astat-lbl">{t.stat4}</div>
          </div>
        </div>
      </div>

      {/* VISION & MISSION */}
      <div className="vm-grid">
        <div className="vm-box vision">
          <h3>
            <i className="fas fa-eye"></i>
            <span>{t.visionTitle}</span>
          </h3>
          <p>{t.visionDesc}</p>
        </div>

        <div className="vm-box mission">
          <h3>
            <i className="fas fa-bullseye"></i>
            <span>{t.missionTitle}</span>
          </h3>
          <ul>
            <li><i className="fas fa-check-circle"></i> <span>{t.mission1}</span></li>
            <li><i className="fas fa-check-circle"></i> <span>{t.mission2}</span></li>
            <li><i className="fas fa-check-circle"></i> <span>{t.mission3}</span></li>
            <li><i className="fas fa-check-circle"></i> <span>{t.mission4}</span></li>
          </ul>
        </div>
      </div>

      {/* PRINCIPAL MESSAGE */}
      <div className="principal-card">
        <div className="principal-img-wrap">
          <div className="principal-img">
            <i className="fas fa-user"></i>
          </div>
          <h4>Sri. Noorulla</h4>
          <p>{t.hmRole}</p>
          <small>GHS Gangonahalli</small>
        </div>
        <div className="principal-msg">
          <blockquote>“{t.hmQuote}”</blockquote>
          <p>{t.hmMsg1}</p>
          <p>{t.hmMsg2}</p>
          <div className="signature">— Sri. Noorulla</div>
        </div>
      </div>

      {/* SCHOOL HISTORY */}
      <div className="timeline">
        <h3 className="timeline-title">{t.historyTitle}</h3>
        <div className="tl-items">
          <div className="tl-item">
            <div className="tl-dot"></div>
            <div className="tl-content">
              <div className="tl-year">1965</div>
              <h4>{t.historyHead1}</h4>
              <p>{t.historyDesc1}</p>
            </div>
          </div>
          <div className="tl-item">
            <div className="tl-dot"></div>
            <div className="tl-content">
              <div className="tl-year">1997</div>
              <h4>{t.historyHead2}</h4>
              <p>{t.historyDesc2}</p>
            </div>
          </div>
          <div className="tl-item">
            <div className="tl-dot"></div>
            <div className="tl-content">
              <div className="tl-year">2015</div>
              <h4>{t.historyHead3}</h4>
              <p>{t.historyDesc3}</p>
            </div>
          </div>
        </div>
      </div>

      {/* FACILITIES */}
      <div className="timeline">
        <h3 className="timeline-title">{t.facilityTitle}</h3>
        <div className="infra-grid">
          <div className="infra-card">
            <div className="infra-icon" style={{ background: '#fff4e8', color: '#e65c00' }}>
              <i className="fas fa-school"></i>
            </div>
            <div>
              <h4>{t.facility1}</h4>
              <p>{t.facilityDesc1}</p>
            </div>
          </div>
          
          <div className="infra-card">
            <div className="infra-icon" style={{ background: '#e8f4ff', color: '#003366' }}>
              <i className="fas fa-book"></i>
            </div>
            <div>
              <h4>{t.facility2}</h4>
              <p>{t.facilityDesc2}</p>
            </div>
          </div>

          <div className="infra-card">
            <div className="infra-icon" style={{ background: '#e8fff2', color: '#008844' }}>
              <i className="fas fa-desktop"></i>
            </div>
            <div>
              <h4>{t.facility3}</h4>
              <p>{t.facilityDesc3}</p>
            </div>
          </div>

          <div className="infra-card">
            <div className="infra-icon" style={{ background: '#fff4e8', color: '#e65c00' }}>
              <i className="fas fa-futbol"></i>
            </div>
            <div>
              <h4>{t.facility4}</h4>
              <p>{t.facilityDesc4}</p>
            </div>
          </div>

          <div className="infra-card">
            <div className="infra-icon" style={{ background: '#e8f4ff', color: '#003366' }}>
              <i className="fas fa-utensils"></i>
            </div>
            <div>
              <h4>{t.facility5}</h4>
              <p>{t.facilityDesc5}</p>
            </div>
          </div>

          <div className="infra-card">
            <div className="infra-icon" style={{ background: '#e8fff2', color: '#008844' }}>
              <i className="fas fa-tint"></i>
            </div>
            <div>
              <h4>{t.facility6}</h4>
              <p>{t.facilityDesc6}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="achievements">
        <h3 id="achieveTitle">
          <i className="fas fa-trophy"></i>
          {t.achieveTitle}
        </h3>
        <div className="achieve-list">
          <div className="achieve-item">
            <div className="trophy">🏆</div>
            <div>
              <h4>{t.achieve1}</h4>
              <p>{t.achieveDesc1}</p>
            </div>
          </div>
          <div className="achieve-item">
            <div className="trophy">⚽</div>
            <div>
              <h4>{t.achieve2}</h4>
              <p>{t.achieveDesc2}</p>
            </div>
          </div>
          <div className="achieve-item">
            <div className="trophy">💻</div>
            <div>
              <h4>{t.achieve3}</h4>
              <p>{t.achieveDesc3}</p>
            </div>
          </div>
          <div className="achieve-item">
            <div className="trophy">🎭</div>
            <div>
              <h4>{t.achieve4}</h4>
              <p>{t.achieveDesc4}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
