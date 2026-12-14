import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import api from '../api/axios';
import { Menu, X, ChevronDown, User, Stethoscope, GraduationCap, HeartPulse, Pill, Leaf, Briefcase, Building, BookOpen, Award, Users, Shield, Laptop, Bell } from 'lucide-react';
import './Navbar.css';

const courseCategories = [
  {
    title: 'Nursing',
    icon: <GraduationCap size={20} />,
    items: ['B.Sc.Nursing', 'GNM', 'ANM']
  },
  {
    title: 'Management',
    icon: <Briefcase size={20} />,
    items: ['BBA', 'BCA', 'MBA', 'MCA', 'PGDM']
  },
  {
    title: 'Diploma Engineering',
    icon: <Award size={20} />,
    items: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Computer Science Engineering - CSE', 'ECE', 'Information Technology', 'EEE']
  },
  {
    title: 'Paramedical',
    icon: <HeartPulse size={20} />,
    items: ['DMLT', 'BMLT', 'DOTA', 'BOTT', 'DPT', 'BPT', 'DRIT', 'BRIT', 'others (All paramedical course)']
  }
];

const galleryCategories = ["All", "Campus", "Events", "Lab", "Convocation", "Image Download"];

const galleryImages = [
  { id: 20, category: "Image Download", src: "/poster1.webp", alt: "BIHMS Poster 1", downloadable: true },
  { id: 21, category: "Image Download", src: "/poster2.webp", alt: "BIHMS Poster 2", downloadable: true },
  { id: 18, category: "Events", src: "/eventimage1.webp", alt: "BIHMS Event 1" },
  { id: 19, category: "Events", src: "/eventimage2.webp", alt: "BIHMS Event 2" },
  { id: 1, category: "Campus", src: "/c1.webp", alt: "BIHMS Campus" },
  { id: 2, category: "Lab", src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Medical Lab" },
  { id: 3, category: "Events", src: "/c2.webp", alt: "BIHMS Event" },
  { id: 4, category: "Convocation", src: "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Graduation Day" },
  { id: 5, category: "Lab", src: "https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Research Laboratory" },
  { id: 6, category: "Campus", src: "/c3.webp", alt: "BIHMS Campus Facilities" },
  { id: 7, category: "Events", src: "/c4.webp", alt: "BIHMS Medical Seminar" },
  { id: 8, category: "Campus", src: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "College Building" },
  { id: 9, category: "Convocation", src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Students Graduating" },
  { id: 10, category: "Events", src: "/c5.webp", alt: "BIHMS Event Photo" },
  { id: 11, category: "Events", src: "/c6.webp", alt: "BIHMS Event Celebration" },
  { id: 12, category: "Events", src: "/c7.webp", alt: "BIHMS Event Memory" },
  { id: 13, category: "Events", src: "/c8.webp", alt: "BIHMS Event Highlight" },
  { id: 14, category: "Campus", src: "/g5.webp", alt: "BIHMS Campus" },
  { id: 15, category: "Campus", src: "/g3.webp", alt: "BIHMS Campus" },
  { id: 16, category: "Campus", src: "/g1.webp", alt: "BIHMS Campus" },
  { id: 17, category: "Campus", src: "/g2.webp", alt: "BIHMS Campus" },
  { id: 22, category: "Events", src: "/E1.jpeg", alt: "BIHMS Event 1" },
  { id: 23, category: "Events", src: "/E2.jpeg", alt: "BIHMS Event 2" },
  { id: 24, category: "Events", src: "/E3.jpeg", alt: "BIHMS Event 3" },
  { id: 25, category: "Events", src: "/E4.jpeg", alt: "BIHMS Event 4" },
  { id: 26, category: "Events", src: "/E5.jpeg", alt: "BIHMS Event 5" },
  { id: 27, category: "Events", src: "/E6.jpeg", alt: "BIHMS Event 6" }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const [activeGalleryCategory, setActiveGalleryCategory] = useState("All");
  
  const [activeNotices, setActiveNotices] = useState([]);
  const [showNoticePopup, setShowNoticePopup] = useState(false);
  const [showBellDropdown, setShowBellDropdown] = useState(false);

  useEffect(() => {
    const fetchNotices = async (retries = 3, delay = 2000) => {
      try {
        const res = await api.get('/notices/active');
        setActiveNotices(res.data);
        if (res.data.length > 0) {
          const latestNoticeId = res.data[0]._id;
          if (sessionStorage.getItem('lastSeenNoticeId') !== latestNoticeId) {
            setShowNoticePopup(true);
          }
        }
      } catch (error) {
        if (retries > 0) {
          setTimeout(() => fetchNotices(retries - 1, delay * 2), delay);
        } else {
          console.error("Failed to fetch notices after retries");
        }
      }
    };
    fetchNotices();
  }, []);


  const handleClosePopup = () => {
    setShowNoticePopup(false);
    if (activeNotices.length > 0) {
      sessionStorage.setItem('lastSeenNoticeId', activeNotices[0]._id);
    }
  };

  const getFullUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') && !url.includes('localhost')) return url;
    
    let filename = '';
    if (url.includes('/uploads/')) {
      filename = url.split('/uploads/').pop();
    } else if (url.includes('\\uploads\\')) {
      filename = url.split('\\uploads\\').pop();
    } else {
      return url;
    }

    const backendUrl = import.meta.env.VITE_API_URL 
      ? import.meta.env.VITE_API_URL.replace('/api', '') 
      : 'http://localhost:5000';
      
    return `${backendUrl}/uploads/${filename}`;
  };

  const filteredGalleryImages = activeGalleryCategory === "All"
    ? galleryImages
    : galleryImages.filter(img => img.category === activeGalleryCategory);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setIsCoursesOpen(false); // close mega menu when mobile menu closes
    setIsGalleryOpen(false);
  };

  const toggleCourses = (e) => {
    // Only toggle on click for mobile or when requested.
    // Desktop will also use hover via CSS, but clicking it will toggle it manually.
    e.preventDefault();
    setIsCoursesOpen(!isCoursesOpen);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        
        {/* Mobile Logo */}
        <div className="mobile-logo">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <img src="/logo.jpg" alt="BIHMS Logo" style={{ height: '36px', width: '36px', borderRadius: '50%' }} />
            <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary)' }}>BIHMS</h2>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><NavLink to="/" onClick={toggleMenu} className={({ isActive }) => isActive ? 'active-nav-link' : ''} end>Home</NavLink></li>
          <li><NavLink to="/about-us" onClick={toggleMenu} className={({ isActive }) => isActive ? 'active-nav-link' : ''}>About Us</NavLink></li>
          
          <li className="dropdown mega-menu-wrapper">
            <span 
              className="dropdown-title" 
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                setIsCoursesOpen(!isCoursesOpen);
                setIsSyllabusOpen(false);
                setIsGalleryOpen(false);
              }}
            >
              Courses <ChevronDown size={16} style={{ transform: isCoursesOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }}/>
            </span>
            <div className={`mega-menu ${isCoursesOpen ? 'show' : ''}`}>
              <div className="mega-menu-grid">
                {courseCategories.map((category, idx) => (
                  <div 
                    key={idx} 
                    className="mega-menu-column"
                  >
                    <h4 
                      className="mega-menu-heading" 
                      style={{ cursor: category.title === 'Nursing' ? 'pointer' : 'default' }}
                    >
                      {category.title === 'Nursing' ? (
                        <Link to="/nursing" onClick={toggleMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
                          <span className="mega-icon-bg">{category.icon}</span> {category.title}
                        </Link>
                      ) : category.title === 'Management' ? (
                        <Link to="/management" onClick={toggleMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
                          <span className="mega-icon-bg">{category.icon}</span> {category.title}
                        </Link>
                      ) : category.title === 'Diploma Engineering' ? (
                        <Link to="/diploma" onClick={toggleMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
                          <span className="mega-icon-bg">{category.icon}</span> {category.title}
                        </Link>
                      ) : category.title === 'Paramedical' ? (
                        <Link to="/paramedical" onClick={toggleMenu} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
                          <span className="mega-icon-bg">{category.icon}</span> {category.title}
                        </Link>
                      ) : (
                        <>
                          <span className="mega-icon-bg">{category.icon}</span> {category.title}
                        </>
                      )}
                    </h4>
                    <ul className="mega-menu-list">
                      {category.items.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          {category.title === 'Nursing' ? (
                            <Link to="/nursing" onClick={toggleMenu}>{item}</Link>
                          ) : category.title === 'Management' ? (
                            <Link to="/management" onClick={toggleMenu}>{item}</Link>
                          ) : category.title === 'Diploma Engineering' ? (
                            <Link to="/diploma" onClick={toggleMenu}>{item}</Link>
                          ) : category.title === 'Paramedical' ? (
                            <Link to="/paramedical" onClick={toggleMenu}>{item}</Link>
                          ) : (
                            <Link to="/admission" onClick={toggleMenu}>{item}</Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>

          <li><NavLink to="/admission" onClick={toggleMenu} className={({ isActive }) => isActive ? 'active-nav-link' : ''}>Admission</NavLink></li>
          <li className="dropdown mega-menu-wrapper">
            <span 
              className="dropdown-title" 
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                setIsSyllabusOpen(!isSyllabusOpen);
                setIsCoursesOpen(false);
                setIsGalleryOpen(false);
              }}
            >
              Subject Syllabus <ChevronDown size={16} style={{ transform: isSyllabusOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }}/>
            </span>
            <div className={`mega-menu ${isSyllabusOpen ? 'show' : ''}`} style={{ padding: '2.5rem 0', background: '#f8fafc' }}>
              <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', padding: '0 2rem' }}>
                  
                  <Link to="/syllabus/nursing" onClick={toggleMenu} style={{ textDecoration: 'none' }}>
                    <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', borderTop: '4px solid #3b82f6', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
                        <Stethoscope size={24} />
                      </div>
                      <h4 style={{ margin: 0, color: '#1e293b', fontSize: '1.1rem', fontWeight: 'bold' }}>Nursing</h4>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>B.Sc. Nursing, GNM, ANM</p>
                    </div>
                  </Link>
                  
                  <Link to="/syllabus/management" onClick={toggleMenu} style={{ textDecoration: 'none' }}>
                    <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', borderTop: '4px solid #8b5cf6', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f5f3ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6' }}>
                        <Briefcase size={24} />
                      </div>
                      <h4 style={{ margin: 0, color: '#1e293b', fontSize: '1.1rem', fontWeight: 'bold' }}>Management</h4>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>BBA, BCA, MBA, MCA, PGDM</p>
                    </div>
                  </Link>

                  <Link to="/syllabus/diploma" onClick={toggleMenu} style={{ textDecoration: 'none' }}>
                    <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', borderTop: '4px solid #14b8a6', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f0fdfa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#14b8a6' }}>
                        <Award size={24} />
                      </div>
                      <h4 style={{ margin: 0, color: '#1e293b', fontSize: '1.1rem', fontWeight: 'bold' }}>Diploma Engineering</h4>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>Civil, CSE, Mechanical, etc.</p>
                    </div>
                  </Link>

                  <Link to="/syllabus/paramedical" onClick={toggleMenu} style={{ textDecoration: 'none' }}>
                    <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', borderTop: '4px solid #f43f5e', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '0.75rem' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#fff1f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f43f5e' }}>
                        <HeartPulse size={24} />
                      </div>
                      <h4 style={{ margin: 0, color: '#1e293b', fontSize: '1.1rem', fontWeight: 'bold' }}>Paramedical</h4>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>DMLT, BPT, etc.</p>
                    </div>
                  </Link>
                  
                </div>
              </div>
            </div>
          </li>
          <li><NavLink to="/drcc" onClick={toggleMenu} className={({ isActive }) => isActive ? 'active-nav-link' : ''}>DRCC</NavLink></li>
          
          <li className="dropdown mega-menu-wrapper">
            <span 
              className="dropdown-title" 
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                setIsGalleryOpen(!isGalleryOpen);
                setIsCoursesOpen(false);
                setIsSyllabusOpen(false);
              }}
            >
              Gallery <ChevronDown size={16} style={{ transform: isGalleryOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }}/>
            </span>
            <div className={`mega-menu ${isGalleryOpen ? 'show' : ''}`} style={{ padding: '2rem 0', maxHeight: '80vh', overflowY: 'auto' }}>
              <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                  {galleryCategories.map(cat => (
                    <button 
                      key={cat}
                      className={`filter-btn ${activeGalleryCategory === cat ? 'active' : ''}`}
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setActiveGalleryCategory(cat); }}
                      style={{ 
                        padding: '0.5rem 1.5rem', 
                        borderRadius: '50px', 
                        border: '1px solid var(--border-light)', 
                        background: activeGalleryCategory === cat ? 'var(--primary)' : 'white', 
                        color: activeGalleryCategory === cat ? 'white' : 'var(--text-dark)', 
                        cursor: 'pointer', 
                        fontWeight: 600,
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="gallery-dropdown-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', padding: '0 1rem' }}>
                  {filteredGalleryImages.map(img => (
                    <div key={img.id} className="gallery-dropdown-item fade-in" style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', backgroundColor: '#f1f5f9', position: 'relative' }}>
                      <img src={img.src} alt={img.alt} style={{ width: '100%', height: '220px', objectFit: 'contain', display: 'block' }} />
                      {img.downloadable && (
                        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '1rem', background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)', display: 'flex', justifyContent: 'flex-end' }}>
                          <a href={img.src} download style={{ background: 'var(--primary)', color: 'white', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '600', textDecoration: 'none' }}>Download</a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </li>

          <li><NavLink to="/contact-us" onClick={toggleMenu} className={({ isActive }) => isActive ? 'active-nav-link' : ''}>Contact</NavLink></li>
          <li className="mobile-only">
            <Link to="/admin/login" onClick={toggleMenu} className="btn-orange">Admin Login</Link>
          </li>
        </ul>

        {/* Desktop Login & Notices Btn */}
        <div className="nav-right desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowBellDropdown(!showBellDropdown)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', color: 'var(--text-dark)' }}
            >
              <Bell size={24} />
              {activeNotices.length > 0 && (
                <span style={{ position: 'absolute', top: '-5px', right: '-5px', backgroundColor: '#ef4444', color: 'white', fontSize: '10px', fontWeight: 'bold', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {activeNotices.length}
                </span>
              )}
            </button>

            {showBellDropdown && (
              <div style={{ position: 'absolute', top: '120%', right: '0', width: '320px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0', zIndex: 100, overflow: 'hidden' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#0f172a' }}>Latest Notices</h3>
                </div>
                <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  {activeNotices.length === 0 ? (
                    <p style={{ padding: '1rem', textAlign: 'center', color: '#64748b', margin: 0 }}>No new notices</p>
                  ) : (
                    activeNotices.map((notice) => (
                      <div key={notice._id} style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>
                        <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem', fontWeight: 600, color: '#0f172a' }}>{notice.title}</h4>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#475569', lineHeight: '1.4' }}>{notice.content}</p>
                        
                        {(notice.documentUrl || notice.photoUrl || notice.linkUrl) && (
                          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                            {notice.documentUrl && (
                              <a href={getFullUrl(notice.documentUrl)} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '4px', textDecoration: 'none' }}>
                                📄 Document
                              </a>
                            )}
                            {notice.photoUrl && (
                              <a href={getFullUrl(notice.photoUrl)} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', backgroundColor: '#f3e8ff', color: '#7e22ce', borderRadius: '4px', textDecoration: 'none' }}>
                                🖼️ Photo
                              </a>
                            )}
                            {notice.linkUrl && (
                              <a href={notice.linkUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', backgroundColor: '#dcfce7', color: '#15803d', borderRadius: '4px', textDecoration: 'none' }}>
                                🔗 Link
                              </a>
                            )}
                          </div>
                        )}

                        <small style={{ display: 'block', marginTop: '0.5rem', color: '#94a3b8', fontSize: '0.75rem' }}>
                          {new Date(notice.createdAt).toLocaleDateString()}
                        </small>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <Link to="/admin/login" className="btn-login-pill">
            <User size={16} /> Login
          </Link>
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Notice Popup Modal */}
      {showNoticePopup && activeNotices.length > 0 && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="fade-in" style={{ backgroundColor: 'white', borderRadius: '12px', padding: '2rem', width: '90%', maxWidth: '500px', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            <button 
              onClick={handleClosePopup}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
            >
              <X size={24} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: '#0891b2' }}>
              <Bell size={28} />
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>Important Notice</h2>
            </div>
            
            <div style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {activeNotices.map((notice, idx) => (
                <div key={notice._id} style={{ marginBottom: idx === activeNotices.length - 1 ? 0 : '1.5rem', paddingBottom: idx === activeNotices.length - 1 ? 0 : '1.5rem', borderBottom: idx === activeNotices.length - 1 ? 'none' : '1px solid #e2e8f0' }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', fontWeight: 600, color: '#0f172a' }}>{notice.title}</h3>
                  <p style={{ margin: '0 0 1rem 0', color: '#475569', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{notice.content}</p>
                  
                  {(notice.documentUrl || notice.photoUrl || notice.linkUrl) && (
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      {notice.documentUrl && (
                        <a href={getFullUrl(notice.documentUrl)} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', fontSize: '0.85rem', padding: '0.4rem 0.75rem', backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '6px', textDecoration: 'none', fontWeight: 500 }}>
                          📄 View Document
                        </a>
                      )}
                      {notice.photoUrl && (
                        <a href={getFullUrl(notice.photoUrl)} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', fontSize: '0.85rem', padding: '0.4rem 0.75rem', backgroundColor: '#f3e8ff', color: '#7e22ce', borderRadius: '6px', textDecoration: 'none', fontWeight: 500 }}>
                          🖼️ View Photo
                        </a>
                      )}
                      {notice.linkUrl && (
                        <a href={notice.linkUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', fontSize: '0.85rem', padding: '0.4rem 0.75rem', backgroundColor: '#dcfce7', color: '#15803d', borderRadius: '6px', textDecoration: 'none', fontWeight: 500 }}>
                          🔗 Visit Link
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <button 
                onClick={handleClosePopup}
                style={{ backgroundColor: '#0891b2', color: 'white', padding: '0.75rem 2rem', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '1rem', transition: 'background-color 0.3s' }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#06b6d4'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#0891b2'}
              >
                Okay, I understand
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
