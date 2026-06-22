import React, { useState, useEffect } from 'react';
import { useLanguage } from './contexts/LanguageContext';
import { useTheme } from './contexts/ThemeContext';
import { supabase } from './supabaseClient';

// Components
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Ticker } from './components/Ticker';
import { Home } from './components/Home';
import { About } from './components/About';
import { Faculty } from './components/Faculty';
import { Gallery } from './components/Gallery';
import { Notices } from './components/Notices';
import { StudyMaterials } from './components/StudyMaterials';
import { VirtualTour } from './components/VirtualTour';
import { Contact } from './components/Contact';
import { AdminPanel } from './components/AdminPanel';

export default function App() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  // Navigation Routing State
  const [currentSection, setCurrentSection] = useState('home');
  
  // Auth state
  const [adminUser, setAdminUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Monitor Supabase session on load
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setAdminUser(session.user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAdminUser(session ? session.user : null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setLoginError('Enter email and password.');
      return;
    }
    setLoginLoading(true);
    setLoginError('');
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });
      if (error) throw error;
      setAdminUser(data.user);
      setShowLoginModal(false);
      setLoginEmail('');
      setLoginPassword('');
      setCurrentSection('admin');
    } catch (err) {
      setLoginError(err.message || 'Login failed. Check credentials.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleCloseLogin = () => {
    setShowLoginModal(false);
    setLoginEmail('');
    setLoginPassword('');
    setLoginError('');
  };

  const renderActiveSection = () => {
    switch (currentSection) {
      case 'home':
        return <Home setCurrentSection={setCurrentSection} />;
      case 'about':
        return <About />;
      case 'faculty':
        return <Faculty />;
      case 'gallery':
        return <Gallery />;
      case 'notices':
        return <Notices />;
      case 'study':
        return <StudyMaterials />;
      case 'tour':
        return <VirtualTour />;
      case 'contact':
        return <Contact onAdminClick={() => setShowLoginModal(true)} />;
      case 'admin':
        if (adminUser) {
          return (
            <AdminPanel 
              adminUser={adminUser} 
              setAdminUser={setAdminUser} 
              onClose={() => setCurrentSection('home')} 
            />
          );
        }
        return <Home setCurrentSection={setCurrentSection} />;
      default:
        return <Home setCurrentSection={setCurrentSection} />;
    }
  };

  // Hide header and footer if admin panel is fully open
  const isAdminActive = currentSection === 'admin' && adminUser;

  return (
    <>
      {!isAdminActive && (
        <>
          <Header currentSection={currentSection} setCurrentSection={setCurrentSection} />
          <Ticker />
        </>
      )}

      <main className={isAdminActive ? '' : 'page'}>
        {renderActiveSection()}
      </main>

      {!isAdminActive && (
        <Footer setCurrentSection={setCurrentSection} />
      )}

      {/* Hidden button for Footer to trigger login modal */}
      <button 
        id="login-trigger" 
        style={{ display: 'none' }} 
        onClick={() => setShowLoginModal(true)} 
      />

      {/* ADMIN LOGIN OVERLAY MODAL */}
      {showLoginModal && (
        <div className="admin-overlay" style={{ display: 'flex' }} onClick={(e) => e.target.classList.contains('admin-overlay') && handleCloseLogin()}>
          <div className="admin-login-box">
            <button className="admin-close-btn" onClick={handleCloseLogin}><i className="fas fa-times"></i></button>
            <div className="admin-login-logo">
              <div className="login-logo-ring"></div>
              <i className="fas fa-shield-alt"></i>
            </div>
            <h2>Admin Portal</h2>
            <p className="admin-login-sub">GHS Gangonahalli — Secure Access</p>
            {loginError && <div className="admin-error" style={{ display: 'block' }}>{loginError}</div>}
            
            <form onSubmit={handleAdminLogin}>
              <div className="admin-field">
                <label>Email</label>
                <div className="admin-input-wrap">
                  <i className="fas fa-envelope"></i>
                  <input 
                    type="email" 
                    placeholder="admin@ghsgangonahalli.in" 
                    value={loginEmail} 
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="admin-field">
                <label>Password</label>
                <div className="admin-input-wrap">
                  <i className="fas fa-lock"></i>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    value={loginPassword} 
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button className="admin-login-btn" type="submit" disabled={loginLoading}>
                {loginLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Verifying...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt"></i> Login
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
