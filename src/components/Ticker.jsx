import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../supabaseClient';

export const Ticker = () => {
  const { t, language, setDynamicTicker } = useLanguage();
  const [tickerItems, setTickerItems] = useState(t.tickerItems);
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);

  // Sync with initial context items
  useEffect(() => {
    setTickerItems(t.tickerItems);
  }, [t.tickerItems]);

  // Load from Supabase on mount
  useEffect(() => {
    const loadTickerFromDB = async () => {
      try {
        const { data, error } = await supabase
          .from('ticker_news')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          setDynamicTicker(data);
          const currentItems = data.map(item => 
            language === 'kn' ? item.text_kn || item.text_en : item.text_en
          ).filter(Boolean);

          if (currentItems.length > 0) {
            setTickerItems(currentItems);
          }
        }
      } catch (e) {
        console.warn('Fallback to static ticker data:', e.message);
      }
    };
    loadTickerFromDB();
  }, [language, setDynamicTicker]);

  // Start ticker auto cycle
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tickerItems.length);
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [tickerItems]);

  const handleDotClick = (index) => {
    setActiveIndex(index);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tickerItems.length);
    }, 4000);
  };

  if (!tickerItems || tickerItems.length === 0) return null;

  return (
    <div className="ticker-bar">
      <div className="ticker-label">
        <i className="fas fa-bullhorn"></i> <span>{t.tickerLbl}</span>
      </div>
      <div className="ticker-track">
        <div className="ticker-slides" style={{ position: 'relative', overflow: 'hidden', height: '100%' }}>
          {tickerItems.map((item, index) => (
            <div
              key={index}
              className={`ticker-slide ${index === activeIndex ? 'active' : ''}`}
              style={{
                position: index === activeIndex ? 'relative' : 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                display: index === activeIndex ? 'block' : 'none'
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="ticker-dots">
        {tickerItems.map((_, index) => (
          <button
            key={index}
            className={`ticker-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => handleDotClick(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};
