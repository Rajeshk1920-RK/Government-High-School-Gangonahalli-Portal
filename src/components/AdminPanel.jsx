import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export const AdminPanel = ({ adminUser, setAdminUser, onClose }) => {
  const [activeTab, setActiveTab] = useState('gallery');
  const [toast, setToast] = useState({ show: false, message: '', isError: false });

  // Grid list data states
  const [galleryItems, setGalleryItems] = useState([]);
  const [facultyItems, setFacultyItems] = useState([]);
  const [noticesItems, setNoticesItems] = useState([]);
  const [studyItems, setStudyItems] = useState([]);
  const [tickerItems, setTickerItems] = useState([]);
  const [loadingTab, setLoadingTab] = useState(false);

  // Modals state
  const [activeModal, setActiveModal] = useState(null); // 'gallery', 'faculty', 'notice', 'study', 'ticker'
  
  // Progress status for uploads
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadLabel, setUploadLabel] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Form states
  const [galForm, setGalForm] = useState({ caption: '', captionKn: '', file: null, previewUrl: '' });
  const [facForm, setFacForm] = useState({ name: '', employeeId: '', subject: '', qualification: '', role: '', roleKn: '', file: null, previewUrl: '' });
  const [noticeForm, setNoticeForm] = useState({ title: '', titleKn: '', desc: '', descKn: '', tag: 'New' });
  const [studyForm, setStudyForm] = useState({ mode: 'file', file: null, fileName: '', fileUrl: '', classNum: '8', materialType: 'textbook', subject: '', subjectKn: '' });
  const [tickerForm, setTickerForm] = useState({ textEn: '', textKn: '' });

  useEffect(() => {
    if (adminUser) {
      loadTabData(activeTab);
    }
  }, [activeTab, adminUser]);

  const showToast = (msg, isErr = false) => {
    setToast({ show: true, message: msg, isError: isErr });
    setTimeout(() => {
      setToast({ show: false, message: '', isError: false });
    }, 4500);
  };

  const loadTabData = async (tab) => {
    setLoadingTab(true);
    try {
      if (tab === 'gallery') {
        const { data, error } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
        if (error) throw error;

        // Resolve signed urls
        const resolved = await Promise.all((data || []).map(async img => {
          let displaySrc = img.src;
          if (img.photo_path) {
            try {
              const { data: sd, error: se } = await supabase.storage.from('gallery-images').createSignedUrl(img.photo_path, 60 * 60);
              if (!se && sd?.signedUrl) displaySrc = sd.signedUrl;
            } catch(e) {}
          }
          return { ...img, displaySrc };
        }));
        setGalleryItems(resolved);
      } else if (tab === 'faculty') {
        const { data, error } = await supabase.from('faculty').select('*').order('created_at', { ascending: true });
        if (error) throw error;

        const resolved = await Promise.all((data || []).map(async f => {
          let displayPhoto = f.photo;
          if (f.photo_path) {
            try {
              const { data: sd, error: se } = await supabase.storage.from('faculty-photos').createSignedUrl(f.photo_path, 60 * 60);
              if (!se && sd?.signedUrl) displayPhoto = sd.signedUrl;
            } catch(e) {}
          }
          return { ...f, displayPhoto };
        }));
        setFacultyItems(resolved);
      } else if (tab === 'notices') {
        const { data, error } = await supabase.from('notices').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setNoticesItems(data || []);
      } else if (tab === 'study') {
        const { data, error } = await supabase.from('study_materials').select('*').order('class_num', { ascending: true });
        if (error) throw error;
        setStudyItems(data || []);
      } else if (tab === 'ticker') {
        const { data, error } = await supabase.from('ticker_news').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setTickerItems(data || []);
      }
    } catch(e) {
      showToast(e.message, true);
    } finally {
      setLoadingTab(false);
    }
  };

  // Helper file uploader
  const uploadToStorage = async (bucket, file, prefix) => {
    setIsUploading(true);
    setUploadProgress(5);
    setUploadLabel('Uploading...');

    const ext = file.name.split('.').pop().toLowerCase();
    const path = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2,7)}.${ext}`;

    // Fake progressive bar ticker
    let pct = 5;
    const interval = setInterval(() => {
      pct = Math.min(pct + Math.random() * 15, 85);
      setUploadProgress(Math.floor(pct));
    }, 200);

    try {
      const { error } = await supabase.storage.from(bucket).upload(path, file, { cacheControl: '3600', upsert: false });
      clearInterval(interval);

      if (error) throw error;

      setUploadProgress(100);
      setUploadLabel('Uploaded successfully ✓');

      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(path);

      // Make bucket public (just in case)
      try { await supabase.storage.updateBucket(bucket, { public: true }); } catch(e) {}

      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 1000);

      return { url: urlData.publicUrl, path };
    } catch(e) {
      clearInterval(interval);
      setUploadProgress(100);
      setUploadLabel('Upload failed!');
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 1500);
      throw e;
    }
  };

  // Gallery CRUD handlers
  const handleSaveGallery = async () => {
    if (!galForm.file) return alert('Please select a photo.');
    if (!galForm.caption) return alert('Caption (English) is required.');
    
    try {
      const { url, path } = await uploadToStorage('gallery-images', galForm.file, 'gallery');
      const { error } = await supabase.from('gallery').insert([{
        src: url,
        caption: galForm.caption,
        caption_kn: galForm.captionKn,
        photo_path: path
      }]);
      if (error) throw error;

      setActiveModal(null);
      setGalForm({ caption: '', captionKn: '', file: null, previewUrl: '' });
      showToast('✅ Photo uploaded & saved successfully!');
      loadTabData('gallery');
    } catch (e) {
      showToast('❌ ' + e.message, true);
    }
  };

  const handleDeleteGallery = async (id, photoPath) => {
    if (!confirm('Delete this photo? Cannot be undone.')) return;
    try {
      if (photoPath) await supabase.storage.from('gallery-images').remove([photoPath]);
      const { error } = await supabase.from('gallery').delete().eq('id', id);
      if (error) throw error;
      showToast('🗑️ Photo deleted from gallery.');
      loadTabData('gallery');
    } catch(e) {
      showToast('❌ ' + e.message, true);
    }
  };

  // Faculty CRUD handlers
  const handleSaveFaculty = async () => {
    if (!facForm.name) return alert('Full Name is required.');
    if (!facForm.role) return alert('Role (English) is required.');
    if (!facForm.subject) return alert('Subject is required.');

    try {
      let photo = '', photo_path = '';
      if (facForm.file) {
        const res = await uploadToStorage('faculty-photos', facForm.file, 'faculty');
        photo = res.url;
        photo_path = res.path;
      }
      const { error } = await supabase.from('faculty').insert([{
        name: facForm.name,
        employee_id: facForm.employeeId,
        subject: facForm.subject,
        qualification: facForm.qualification,
        role: facForm.role,
        role_kn: facForm.roleKn,
        photo,
        photo_path
      }]);
      if (error) throw error;

      setActiveModal(null);
      setFacForm({ name: '', employeeId: '', subject: '', qualification: '', role: '', roleKn: '', file: null, previewUrl: '' });
      showToast('✅ Faculty member added!');
      loadTabData('faculty');
    } catch (e) {
      showToast('❌ ' + e.message, true);
    }
  };

  const handleDeleteFaculty = async (id, photoPath) => {
    if (!confirm('Remove this faculty member?')) return;
    try {
      if (photoPath) await supabase.storage.from('faculty-photos').remove([photoPath]);
      const { error } = await supabase.from('faculty').delete().eq('id', id);
      if (error) throw error;
      showToast('🗑️ Faculty member removed.');
      loadTabData('faculty');
    } catch(e) {
      showToast('❌ ' + e.message, true);
    }
  };

  // Notices CRUD handlers
  const handleSaveNotice = async () => {
    if (!noticeForm.title) return alert('English title is required.');
    try {
      const { error } = await supabase.from('notices').insert([{
        title: noticeForm.title,
        title_kn: noticeForm.titleKn,
        description: noticeForm.desc,
        description_kn: noticeForm.descKn,
        tag: noticeForm.tag
      }]);
      if (error) throw error;

      setActiveModal(null);
      setNoticeForm({ title: '', titleKn: '', desc: '', descKn: '', tag: 'New' });
      showToast('✅ Notice published!');
      loadTabData('notices');
    } catch (e) {
      showToast('❌ ' + e.message, true);
    }
  };

  const handleDeleteNotice = async (id) => {
    if (!confirm('Delete this notice?')) return;
    try {
      const { error } = await supabase.from('notices').delete().eq('id', id);
      if (error) throw error;
      showToast('🗑️ Notice deleted.');
      loadTabData('notices');
    } catch(e) {
      showToast('❌ ' + e.message, true);
    }
  };

  // Study Materials CRUD handlers
  const handleSaveStudy = async () => {
    if (!studyForm.subject) return alert('Subject is required.');
    if (studyForm.mode === 'link' && !studyForm.fileUrl) return alert('Please enter a URL.');
    if (studyForm.mode === 'file' && !studyForm.file) return alert('Please select a PDF file.');

    const typeLabels = { textbook: 'Textbook Part 1', textbook2: 'Textbook Part 2', qp_prev: 'Previous Year Paper', qp_model: 'Model Paper' };

    try {
      let fileUrl = studyForm.fileUrl;
      let filePath = '';

      if (studyForm.mode === 'file') {
        const res = await uploadToStorage('study-files', studyForm.file, 'study');
        fileUrl = res.url;
        filePath = res.path;
      }

      const { error } = await supabase.from('study_materials').insert([{
        class_num: parseInt(studyForm.classNum),
        subject: studyForm.subject,
        subject_kn: studyForm.subjectKn,
        material_type: studyForm.materialType,
        file_url: fileUrl,
        file_path: filePath,
        type_label: typeLabels[studyForm.materialType]
      }]);
      if (error) throw error;

      setActiveModal(null);
      setStudyForm({ mode: 'file', file: null, fileName: '', fileUrl: '', classNum: '8', materialType: 'textbook', subject: '', subjectKn: '' });
      showToast('✅ Material saved successfully!');
      loadTabData('study');
    } catch (e) {
      showToast('❌ ' + e.message, true);
    }
  };

  const handleDeleteStudy = async (id, filePath) => {
    if (!confirm('Delete this material?')) return;
    try {
      if (filePath) await supabase.storage.from('study-files').remove([filePath]);
      const { error } = await supabase.from('study_materials').delete().eq('id', id);
      if (error) throw error;
      showToast('🗑️ Material deleted.');
      loadTabData('study');
    } catch(e) {
      showToast('❌ ' + e.message, true);
    }
  };

  // News Ticker CRUD handlers
  const handleSaveTicker = async () => {
    if (!tickerForm.textEn) return alert('English text is required.');
    try {
      const { error } = await supabase.from('ticker_news').insert([{
        text_en: tickerForm.textEn,
        text_kn: tickerForm.textKn
      }]);
      if (error) throw error;

      setActiveModal(null);
      setTickerForm({ textEn: '', textKn: '' });
      showToast('✅ News item added!');
      loadTabData('ticker');
    } catch (e) {
      showToast('❌ ' + e.message, true);
    }
  };

  const handleDeleteTicker = async (id) => {
    if (!confirm('Delete this news item?')) return;
    try {
      const { error } = await supabase.from('ticker_news').delete().eq('id', id);
      if (error) throw error;
      showToast('🗑️ News item deleted.');
      loadTabData('ticker');
    } catch(e) {
      showToast('❌ ' + e.message, true);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAdminUser(null);
    onClose();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e, callback) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) callback(file);
  };

  // Form image picker change loaders
  const loadImgPreview = (file, callbackFormSetter) => {
    const reader = new FileReader();
    reader.onload = e => {
      callbackFormSetter(prev => ({ ...prev, file, previewUrl: e.target.result }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="admin-panel" id="adminPanel" style={{ display: 'flex' }}>
      {/* Sidebar */}
      <div className="ap-sidebar">
        <div className="ap-brand">
          <div className="ap-brand-icon"><i className="fas fa-shield-alt"></i></div>
          <div>
            <div className="ap-brand-title">Admin Panel</div>
            <div className="ap-brand-sub">GHS Gangonahalli</div>
          </div>
        </div>
        <div className="ap-user" id="apUser">
          <i className="fas fa-user-shield"></i>
          <span>{adminUser?.email || 'Admin'}</span>
        </div>
        <div className="ap-nav-label">MANAGE</div>
        <nav className="ap-nav">
          <button className={`ap-nav-btn ${activeTab === 'gallery' ? 'active' : ''}`} onClick={() => setActiveTab('gallery')}>
            <span className="ap-nav-icon"><i className="fas fa-images"></i></span> Gallery
          </button>
          <button className={`ap-nav-btn ${activeTab === 'faculty' ? 'active' : ''}`} onClick={() => setActiveTab('faculty')}>
            <span className="ap-nav-icon"><i className="fas fa-chalkboard-user"></i></span> Faculty
          </button>
          <button className={`ap-nav-btn ${activeTab === 'notices' ? 'active' : ''}`} onClick={() => setActiveTab('notices')}>
            <span className="ap-nav-icon"><i className="fas fa-newspaper"></i></span> Notices
          </button>
          <button className={`ap-nav-btn ${activeTab === 'study' ? 'active' : ''}`} onClick={() => setActiveTab('study')}>
            <span className="ap-nav-icon"><i className="fas fa-book-open"></i></span> Study Materials
          </button>
          <button className={`ap-nav-btn ${activeTab === 'ticker' ? 'active' : ''}`} onClick={() => setActiveTab('ticker')}>
            <span className="ap-nav-icon"><i className="fas fa-bullhorn"></i></span> News Ticker
          </button>
        </nav>
        <div className="ap-sidebar-footer">
          <button className="ap-logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
          <button className="ap-logout-btn" style={{ background: '#555', marginTop: '10px' }} onClick={onClose}>
            <i className="fas fa-times"></i> Close Panel
          </button>
        </div>
      </div>

      {/* Main dashboard content */}
      <div className="ap-main" style={{ position: 'relative' }}>
        {toast.show && (
          <div 
            className={`ap-toast ${toast.isError ? 'ap-toast-err' : 'ap-toast-ok'}`}
            style={{ display: 'flex', position: 'absolute', top: '20px', right: '20px', zIndex: 100 }}
          >
            {toast.message}
          </div>
        )}

        {/* ── GALLERY TAB ── */}
        {activeTab === 'gallery' && (
          <div className="ap-tab active">
            <div className="ap-tab-header">
              <div>
                <h2><i className="fas fa-images"></i> Gallery</h2>
                <p className="ap-tab-sub">Upload school photos directly — stored in Supabase</p>
              </div>
              <button className="ap-add-btn" onClick={() => setActiveModal('gallery')}>
                <i className="fas fa-plus"></i> Add Photo
              </button>
            </div>
            
            {loadingTab ? (
              <div className="ap-loading"><i className="fas fa-spinner fa-spin"></i> Loading gallery...</div>
            ) : galleryItems.length === 0 ? (
              <div className="ap-empty">
                <i className="fas fa-image"></i>
                <p>No photos yet.<br />Click <strong>Add Photo</strong> to upload your first one.</p>
              </div>
            ) : (
              <div className="ap-gallery-grid">
                {galleryItems.map((img) => (
                  <div className="ap-gallery-card" key={img.id}>
                    <div className="ap-gallery-img-wrap">
                      <img 
                        src={img.displaySrc} 
                        alt={img.caption} 
                        loading="lazy"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.insertAdjacentHTML('afterend', '<div class="ap-img-err"><i class="fas fa-image"></i></div>');
                        }}
                      />
                      <button className="ap-card-del" onClick={() => handleDeleteGallery(img.id, img.photo_path)}>
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                    <div className="ap-gallery-card-info">
                      <span>{img.caption}</span>
                      {img.caption_kn && <small>{img.caption_kn}</small>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── FACULTY TAB ── */}
        {activeTab === 'faculty' && (
          <div className="ap-tab active">
            <div className="ap-tab-header">
              <div>
                <h2><i className="fas fa-chalkboard-user"></i> Faculty</h2>
                <p className="ap-tab-sub">Add staff photos — uploaded directly to Supabase Storage</p>
              </div>
              <button className="ap-add-btn" onClick={() => setActiveModal('faculty')}>
                <i className="fas fa-plus"></i> Add Faculty
              </button>
            </div>

            {loadingTab ? (
              <div className="ap-loading"><i className="fas fa-spinner fa-spin"></i> Loading faculty...</div>
            ) : facultyItems.length === 0 ? (
              <div className="ap-empty">
                <i className="fas fa-users"></i>
                <p>No faculty added yet.<br />Click <strong>Add Faculty</strong> to begin.</p>
              </div>
            ) : (
              <div className="ap-faculty-grid">
                {facultyItems.map((f) => (
                  <div className="ap-fac-card" key={f.id}>
                    <div className="ap-fac-photo">
                      {f.displayPhoto ? (
                        <img 
                          src={f.displayPhoto} 
                          alt={f.name}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <i className="fas fa-user-tie" style={{ display: f.displayPhoto ? 'none' : 'flex' }}></i>
                    </div>
                    <div className="ap-fac-info">
                      <strong>{f.name}</strong>
                      <span className="ap-fac-role">{f.role || ''}</span>
                      <div className="ap-fac-meta">
                        {f.subject && <span><i className="fas fa-book"></i> {f.subject}</span>}
                        {f.employee_id && <span><i className="fas fa-id-badge"></i> {f.employee_id}</span>}
                        {f.qualification && <span><i className="fas fa-graduation-cap"></i> {f.qualification}</span>}
                      </div>
                    </div>
                    <button className="ap-card-del" onClick={() => handleDeleteFaculty(f.id, f.photo_path)}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── NOTICES TAB ── */}
        {activeTab === 'notices' && (
          <div className="ap-tab active">
            <div className="ap-tab-header">
              <div>
                <h2><i className="fas fa-newspaper"></i> Notices</h2>
                <p className="ap-tab-sub">Publish important announcements for students & parents</p>
              </div>
              <button className="ap-add-btn" onClick={() => setActiveModal('notice')}>
                <i className="fas fa-plus"></i> Add Notice
              </button>
            </div>

            {loadingTab ? (
              <div className="ap-loading"><i className="fas fa-spinner fa-spin"></i> Loading notices...</div>
            ) : noticesItems.length === 0 ? (
              <div className="ap-empty">
                <i className="fas fa-newspaper"></i>
                <p>No notices yet.<br />Click <strong>Add Notice</strong> to publish one.</p>
              </div>
            ) : (
              <div className="ap-list">
                {noticesItems.map((n) => (
                  <div className="ap-list-card" key={n.id}>
                    <div className="ap-list-card-left">
                      <span className={`ap-tag ap-tag-${(n.tag||'').toLowerCase()}`}>{n.tag || 'Notice'}</span>
                      <strong>{n.title}</strong>
                      {n.description && <p>{n.description}</p>}
                      {n.title_kn && <small className="kn">{n.title_kn}</small>}
                    </div>
                    <button className="ap-del-icon" onClick={() => handleDeleteNotice(n.id)}>
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── STUDY MATERIALS TAB ── */}
        {activeTab === 'study' && (
          <div className="ap-tab active">
            <div className="ap-tab-header">
              <div>
                <h2><i className="fas fa-book-open"></i> Study Materials</h2>
                <p className="ap-tab-sub">Upload PDFs to Supabase or link Google Drive files</p>
              </div>
              <button className="ap-add-btn" onClick={() => setActiveModal('study')}>
                <i className="fas fa-plus"></i> Add Material
              </button>
            </div>

            {loadingTab ? (
              <div className="ap-loading"><i className="fas fa-spinner fa-spin"></i> Loading materials...</div>
            ) : studyItems.length === 0 ? (
              <div className="ap-empty">
                <i className="fas fa-book-open"></i>
                <p>No materials yet.<br />Upload a PDF or add a Drive link.</p>
              </div>
            ) : (
              <div className="ap-list">
                {studyItems.map((m) => {
                  const icons = { textbook: 'fa-book', textbook2: 'fa-book-open', qp_prev: 'fa-file-alt', qp_model: 'fa-file-signature' };
                  return (
                    <div className="ap-list-card" key={m.id}>
                      <div className="ap-list-card-left">
                        <span className="ap-tag">Class {m.class_num}</span>
                        <strong>
                          <i className={`fas ${icons[m.material_type] || 'fa-file'}`} style={{ color: 'var(--orange)', marginRight: '6px' }}></i>
                          {m.subject}
                        </strong>
                        <p>{m.type_label || m.material_type} {m.subject_kn ? ' · ' + m.subject_kn : ''}</p>
                        <a className="ap-view-link" href={m.file_url} target="_blank" rel="noopener noreferrer">
                          <i className="fas fa-external-link-alt"></i> View / Download
                        </a>
                      </div>
                      <button className="ap-del-icon" onClick={() => handleDeleteStudy(m.id, m.file_path)}>
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── NEWS TICKER TAB ── */}
        {activeTab === 'ticker' && (
          <div className="ap-tab active">
            <div className="ap-tab-header">
              <div>
                <h2><i className="fas fa-bullhorn"></i> News Ticker</h2>
                <p className="ap-tab-sub">Scrolling news shown at the top of the website</p>
              </div>
              <button className="ap-add-btn" onClick={() => setActiveModal('ticker')}>
                <i className="fas fa-plus"></i> Add News
              </button>
            </div>

            {loadingTab ? (
              <div className="ap-loading"><i className="fas fa-spinner fa-spin"></i> Loading ticker...</div>
            ) : tickerItems.length === 0 ? (
              <div className="ap-empty">
                <i className="fas fa-bullhorn"></i>
                <p>No news items yet.<br />Click <strong>Add News</strong> to publish one.</p>
              </div>
            ) : (
              <div className="ap-list">
                {tickerItems.map((t) => (
                  <div className="ap-list-card" key={t.id}>
                    <div className="ap-list-card-left">
                      <strong><i className="fas fa-bullhorn" style={{ color: 'var(--orange)', marginRight: '6px' }}></i>{t.text_en}</strong>
                      {t.text_kn && <small className="kn">{t.text_kn}</small>}
                    </div>
                    <button className="ap-del-icon" onClick={() => handleDeleteTicker(t.id)}>
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* ALL MODALS (inside admin-panel wrapper) */}
      {/* ══════════════════════════════════════════════ */}

      {/* GALLERY MODAL */}
      {activeModal === 'gallery' && (
        <div className="apm-overlay" style={{ display: 'flex' }} onClick={(e) => e.target.classList.contains('apm-overlay') && setActiveModal(null)}>
          <div className="apm-box">
            <div className="apm-header">
              <h3><i className="fas fa-image"></i> Add Gallery Photo</h3>
              <button className="apm-close" onClick={() => setActiveModal(null)}><i className="fas fa-times"></i></button>
            </div>
            <div className="apm-body">
              <div 
                className="upload-zone" 
                onClick={() => document.getElementById('newGalPhotoFile').click()} 
                onDragOver={handleDragOver} 
                onDragLeave={handleDragLeave} 
                onDrop={(e) => handleDrop(e, (file) => {
                  if (file.size > 5 * 1024 * 1024) return alert('Max image size is 5MB.');
                  loadImgPreview(file, setGalForm);
                })}
              >
                {galForm.previewUrl ? (
                  <img src={galForm.previewUrl} alt="Preview" style={{ display: 'block' }} />
                ) : (
                  <div>
                    <div className="uz-icon"><i className="fas fa-cloud-upload-alt"></i></div>
                    <div className="uz-title">Click or drag photo here</div>
                    <div className="uz-sub">JPG, PNG, WEBP — max 5 MB</div>
                  </div>
                )}
                {galForm.previewUrl && <div className="uz-change" style={{ display: 'flex' }}><i className="fas fa-sync-alt"></i> Change Photo</div>}
              </div>
              <input 
                type="file" 
                id="newGalPhotoFile" 
                accept="image/*" 
                style={{ display: 'none' }} 
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    if (file.size > 5 * 1024 * 1024) return alert('Max image size is 5MB.');
                    loadImgPreview(file, setGalForm);
                  }
                }}
              />
              
              {isUploading && (
                <div className="uz-progress-wrap" style={{ display: 'block' }}>
                  <div className="uz-progress-track"><div className="uz-progress-bar" style={{ width: `${uploadProgress}%` }}></div></div>
                  <span>{uploadLabel}</span>
                </div>
              )}

              <div className="apm-field">
                <label>Caption (English) <span className="req">*</span></label>
                <input 
                  type="text" 
                  placeholder="School Annual Day 2024" 
                  value={galForm.caption}
                  onChange={(e) => setGalForm(prev => ({ ...prev, caption: e.target.value }))}
                />
              </div>
              <div className="apm-field">
                <label>Caption (ಕನ್ನಡ)</label>
                <input 
                  type="text" 
                  placeholder="ಶಾಲಾ ವಾರ್ಷಿಕೋತ್ಸವ 2024" 
                  value={galForm.captionKn}
                  onChange={(e) => setGalForm(prev => ({ ...prev, captionKn: e.target.value }))}
                />
              </div>
            </div>
            <div className="apm-footer">
              <button className="apm-cancel" onClick={() => setActiveModal(null)}>Cancel</button>
              <button className="apm-save" onClick={handleSaveGallery} disabled={isUploading}>
                <i className="fas fa-cloud-upload-alt"></i> Upload & Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FACULTY MODAL */}
      {activeModal === 'faculty' && (
        <div className="apm-overlay" style={{ display: 'flex' }} onClick={(e) => e.target.classList.contains('apm-overlay') && setActiveModal(null)}>
          <div className="apm-box">
            <div className="apm-header">
              <h3><i className="fas fa-user-plus"></i> Add Faculty Member</h3>
              <button className="apm-close" onClick={() => setActiveModal(null)}><i className="fas fa-times"></i></button>
            </div>
            <div className="apm-body">
              <div className="fac-upload-row">
                <div 
                  className="fac-upload-zone" 
                  onClick={() => document.getElementById('newFacPhotoFile').click()} 
                  onDragOver={handleDragOver} 
                  onDragLeave={handleDragLeave} 
                  onDrop={(e) => handleDrop(e, (file) => {
                    if (file.size > 3 * 1024 * 1024) return alert('Max image size is 3MB.');
                    loadImgPreview(file, setFacForm);
                  })}
                >
                  {facForm.previewUrl ? (
                    <img src={facForm.previewUrl} alt="Preview" style={{ display: 'block' }} />
                  ) : (
                    <div>
                      <i className="fas fa-camera-retro"></i>
                      <span>Photo</span>
                    </div>
                  )}
                  {facForm.previewUrl && <div className="fac-uz-change" style={{ display: 'flex' }}><i className="fas fa-sync-alt"></i></div>}
                </div>
                <input 
                  type="file" 
                  id="newFacPhotoFile" 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      if (file.size > 3 * 1024 * 1024) return alert('Max image size is 3MB.');
                      loadImgPreview(file, setFacForm);
                    }
                  }}
                />
                <div className="fac-upload-info">
                  {isUploading && (
                    <div className="uz-progress-wrap" style={{ display: 'block' }}>
                      <div className="uz-progress-track"><div className="uz-progress-bar" style={{ width: `${uploadProgress}%` }}></div></div>
                      <span>{uploadLabel}</span>
                    </div>
                  )}
                  <p className="fac-upload-hint">Click photo area or drag image. JPG/PNG, max 3 MB. Optional but recommended.</p>
                </div>
              </div>

              <div className="apm-grid2">
                <div className="apm-field">
                  <label>Full Name <span className="req">*</span></label>
                  <input type="text" placeholder="Sri. Noorulla" value={facForm.name} onChange={(e) => setFacForm(prev => ({ ...prev, name: e.target.value }))} />
                </div>
                <div className="apm-field">
                  <label>Employee ID</label>
                  <input type="text" placeholder="EMP-2024-001" value={facForm.employeeId} onChange={(e) => setFacForm(prev => ({ ...prev, employeeId: e.target.value }))} />
                </div>
                <div className="apm-field">
                  <label>Subject <span class="req">*</span></label>
                  <input type="text" placeholder="Mathematics" value={facForm.subject} onChange={(e) => setFacForm(prev => ({ ...prev, subject: e.target.value }))} />
                </div>
                <div className="apm-field">
                  <label>Qualification</label>
                  <input type="text" placeholder="B.Ed, M.Sc" value={facForm.qualification} onChange={(e) => setFacForm(prev => ({ ...prev, qualification: e.target.value }))} />
                </div>
                <div className="apm-field">
                  <label>Role (English) <span class="req">*</span></label>
                  <input type="text" placeholder="Subject Teacher" value={facForm.role} onChange={(e) => setFacForm(prev => ({ ...prev, role: e.target.value }))} />
                </div>
                <div className="apm-field">
                  <label>Role (ಕನ್ನಡ)</label>
                  <input type="text" placeholder="ವಿಷಯ ಶಿಕ್ಷಕರು" value={facForm.roleKn} onChange={(e) => setFacForm(prev => ({ ...prev, roleKn: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="apm-footer">
              <button className="apm-cancel" onClick={() => setActiveModal(null)}>Cancel</button>
              <button className="apm-save" onClick={handleSaveFaculty} disabled={isUploading}>
                <i className="fas fa-cloud-upload-alt"></i> Upload & Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NOTICE MODAL */}
      {activeModal === 'notice' && (
        <div className="apm-overlay" style={{ display: 'flex' }} onClick={(e) => e.target.classList.contains('apm-overlay') && setActiveModal(null)}>
          <div className="apm-box">
            <div className="apm-header">
              <h3><i className="fas fa-newspaper"></i> Add Notice</h3>
              <button className="apm-close" onClick={() => setActiveModal(null)}><i className="fas fa-times"></i></button>
            </div>
            <div className="apm-body">
              <div className="apm-field">
                <label>Title (English) <span class="req">*</span></label>
                <input type="text" placeholder="Annual Exam Schedule 2024" value={noticeForm.title} onChange={(e) => setNoticeForm(prev => ({ ...prev, title: e.target.value }))} />
              </div>
              <div className="apm-field">
                <label>Title (ಕನ್ನಡ)</label>
                <input type="text" placeholder="ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ ವೇಳಾಪಟ್ಟಿ 2024" value={noticeForm.titleKn} onChange={(e) => setNoticeForm(prev => ({ ...prev, titleKn: e.target.value }))} />
              </div>
              <div className="apm-field">
                <label>Description (English)</label>
                <textarea rows="3" placeholder="Exams will be conducted from..." value={noticeForm.desc} onChange={(e) => setNoticeForm(prev => ({ ...prev, desc: e.target.value }))}></textarea>
              </div>
              <div className="apm-field">
                <label>Description (ಕನ್ನಡ)</label>
                <textarea rows="3" placeholder="ಪರೀಕ್ಷೆಗಳು ದಿನಾಂಕದಿಂದ ನಡೆಯಲಿವೆ..." value={noticeForm.descKn} onChange={(e) => setNoticeForm(prev => ({ ...prev, descKn: e.target.value }))}></textarea>
              </div>
              <div className="apm-field">
                <label>Tag</label>
                <div className="apm-tag-group" id="noticeTagGroup">
                  {['New', 'Important', 'Exam', 'Scholarship', 'Event'].map((tagOption) => {
                    const icons = { New: '🆕', Important: '❗', Exam: '📝', Scholarship: '🎓', Event: '🎉' };
                    return (
                      <button 
                        key={tagOption}
                        type="button" 
                        className={`tag-opt ${noticeForm.tag === tagOption ? 'active' : ''}`}
                        onClick={() => setNoticeForm(prev => ({ ...prev, tag: tagOption }))}
                      >
                        {icons[tagOption]} {tagOption}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="apm-footer">
              <button className="apm-cancel" onClick={() => setActiveModal(null)}>Cancel</button>
              <button className="apm-save" onClick={handleSaveNotice}><i className="fas fa-save"></i> Save Notice</button>
            </div>
          </div>
        </div>
      )}

      {/* STUDY MATERIAL MODAL */}
      {activeModal === 'study' && (
        <div className="apm-overlay" style={{ display: 'flex' }} onClick={(e) => e.target.classList.contains('apm-overlay') && setActiveModal(null)}>
          <div className="apm-box">
            <div className="apm-header">
              <h3><i className="fas fa-book-open"></i> Add Study Material</h3>
              <button className="apm-close" onClick={() => setActiveModal(null)}><i className="fas fa-times"></i></button>
            </div>
            <div className="apm-body">
              <div className="study-mode-toggle">
                <button 
                  type="button" 
                  className={`smt-btn ${studyForm.mode === 'file' ? 'active' : ''}`} 
                  onClick={() => setStudyForm(prev => ({ ...prev, mode: 'file' }))}
                >
                  <i className="fas fa-file-pdf"></i> Upload PDF
                </button>
                <button 
                  type="button" 
                  className={`smt-btn ${studyForm.mode === 'link' ? 'active' : ''}`} 
                  onClick={() => setStudyForm(prev => ({ ...prev, mode: 'link' }))}
                >
                  <i className="fab fa-google-drive"></i> Drive Link
                </button>
              </div>

              {studyForm.mode === 'file' ? (
                <div id="studyFileZone">
                  <div 
                    className="upload-zone sm-upload-zone" 
                    onClick={() => document.getElementById('newStudyFile').click()} 
                    onDragOver={handleDragOver} 
                    onDragLeave={handleDragLeave} 
                    onDrop={(e) => handleDrop(e, (file) => {
                      if (file.size > 20 * 1024 * 1024) return alert('PDF must be under 20MB.');
                      setStudyForm(prev => ({ ...prev, file, fileName: file.name }));
                    })}
                  >
                    {studyForm.fileName ? (
                      <div className="uz-file-selected" style={{ display: 'flex' }}>
                        <i className="fas fa-file-pdf" style={{ color: '#e53935', fontSize: '2rem' }}></i>
                        <span>{studyForm.fileName}</span>
                      </div>
                    ) : (
                      <div>
                        <div className="uz-icon"><i className="fas fa-file-pdf"></i></div>
                        <div className="uz-title">Click or drag PDF here</div>
                        <div className="uz-sub">PDF — max 20 MB</div>
                      </div>
                    )}
                  </div>
                  <input 
                    type="file" 
                    id="newStudyFile" 
                    accept=".pdf,application/pdf" 
                    style={{ display: 'none' }} 
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        if (file.size > 20 * 1024 * 1024) return alert('PDF must be under 20MB.');
                        setStudyForm(prev => ({ ...prev, file, fileName: file.name }));
                      }
                    }}
                  />
                  {isUploading && (
                    <div className="uz-progress-wrap" style={{ display: 'block', marginTop: '10px' }}>
                      <div className="uz-progress-track"><div className="uz-progress-bar" style={{ width: `${uploadProgress}%` }}></div></div>
                      <span>{uploadLabel}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div id="studyLinkZone">
                  <div className="apm-field">
                    <label>Google Drive / URL <span class="req">*</span></label>
                    <input 
                      type="url" 
                      placeholder="https://drive.google.com/file/d/..." 
                      value={studyForm.fileUrl} 
                      onChange={(e) => setStudyForm(prev => ({ ...prev, fileUrl: e.target.value }))}
                    />
                  </div>
                </div>
              )}

              <div className="apm-grid2" style={{ marginTop: '15px' }}>
                <div className="apm-field">
                  <label>Class <span class="req">*</span></label>
                  <select value={studyForm.classNum} onChange={(e) => setStudyForm(prev => ({ ...prev, classNum: e.target.value }))}>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                  </select>
                </div>
                <div className="apm-field">
                  <label>Type <span class="req">*</span></label>
                  <select value={studyForm.materialType} onChange={(e) => setStudyForm(prev => ({ ...prev, materialType: e.target.value }))}>
                    <option value="textbook">Textbook Part 1</option>
                    <option value="textbook2">Textbook Part 2</option>
                    <option value="qp_prev">Previous Year Paper</option>
                    <option value="qp_model">Model Paper</option>
                  </select>
                </div>
                <div className="apm-field">
                  <label>Subject (English) <span class="req">*</span></label>
                  <input type="text" placeholder="Mathematics" value={studyForm.subject} onChange={(e) => setStudyForm(prev => ({ ...prev, subject: e.target.value }))} />
                </div>
                <div className="apm-field">
                  <label>Subject (ಕನ್ನಡ)</label>
                  <input type="text" placeholder="ಗಣಿತ" value={studyForm.subjectKn} onChange={(e) => setStudyForm(prev => ({ ...prev, subjectKn: e.target.value }))} />
                </div>
              </div>
            </div>
            <div className="apm-footer">
              <button className="apm-cancel" onClick={() => setActiveModal(null)}>Cancel</button>
              <button className="apm-save" onClick={handleSaveStudy} disabled={isUploading}>
                <i className="fas fa-cloud-upload-alt"></i> Upload & Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TICKER MODAL */}
      {activeModal === 'ticker' && (
        <div className="apm-overlay" style={{ display: 'flex' }} onClick={(e) => e.target.classList.contains('apm-overlay') && setActiveModal(null)}>
          <div className="apm-box apm-box-sm">
            <div className="apm-header">
              <h3><i className="fas fa-bullhorn"></i> Add News Item</h3>
              <button className="apm-close" onClick={() => setActiveModal(null)}><i className="fas fa-times"></i></button>
            </div>
            <div className="apm-body">
              <div className="apm-field">
                <label>News Text (English) <span class="req">*</span></label>
                <input type="text" placeholder="📢 Admission open for 2025-26..." value={tickerForm.textEn} onChange={(e) => setTickerForm(prev => ({ ...prev, textEn: e.target.value }))} />
              </div>
              <div className="apm-field">
                <label>News Text (ಕನ್ನಡ)</label>
                <input type="text" placeholder="📢 2025-26ನೇ ಸಾಲಿನ ಪ್ರವೇಶ ತೆರೆದಿದೆ..." value={tickerForm.textKn} onChange={(e) => setTickerForm(prev => ({ ...prev, textKn: e.target.value }))} />
              </div>
            </div>
            <div className="apm-footer">
              <button className="apm-cancel" onClick={() => setActiveModal(null)}>Cancel</button>
              <button className="apm-save" onClick={handleSaveTicker}><i className="fas fa-save"></i> Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
