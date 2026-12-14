import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, Users } from 'lucide-react';
import api from '../api/axios';
import './Footer.css';

const Footer = () => {
  const [visitorCount, setVisitorCount] = useState(null);

  useEffect(() => {
    const fetchVisitorCount = async (retries = 3, delay = 2000) => {
      try {
        const response = await api.get('/analytics/visitor-count');
        setVisitorCount(response.data.count);
      } catch (error) {
        if (retries > 0) {
          setTimeout(() => fetchVisitorCount(retries - 1, delay * 2), delay);
        } else {
          console.error('Failed to fetch visitor count after retries', error);
        }
      }
    };

    fetchVisitorCount();
  }, []);


  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="connect-header">
            <h2>Let's Connect there</h2>
            <Link to="/contact-us" className="btn-orange">Contact Us</Link>
          </div>
          <div className="teal-divider"></div>
        </div>
      </div>

      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-brand" style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1.5rem' }}>
                <img src="/logo.jpg" alt="BIHMS Logo" style={{ height: '90px', width: '90px', borderRadius: '50%', background: '#fff', padding: '3px' }} />
                <h3 className="footer-logo" style={{ margin: 0, fontSize: '1.8rem' }}>BIHMS</h3>
              </div>
              <p className="footer-desc">
                Bihar Institute of Health & Management Studies is dedicated to guiding students towards a bright future through expert educational guidance.
              </p>
              <div className="social-links">
                <a href="https://www.facebook.com/people/Bihar-institue-of-health-and-management-studies/61592442525530/?rdid=S2466dJ3JaAYd7pL&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Ei1jNhjUA%2F" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 3.308 1.803 6.913 2.423 10.034 1.517 3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753C20.18 7.773 21.692 5.25 22 4.009z"></path></svg>
                </a>
                <a href="https://www.instagram.com/bihms_dbg?utm_source=qr&igsh=MTBtZnlvMnhpazc5cQ%3D%3D" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="https://www.linkedin.com/in/bihms-college-9b265b427/" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginTop: '1.5rem' }}>
                <h5 style={{ color: '#f97316', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Channel Partner</h5>
                <div style={{ display: 'flex', gap: '150px', alignItems: 'center' }}>
                  <a href="http://missioneducation.info/" target="_blank" rel="noopener noreferrer">
                    <img src="/info-removebg.webp" alt="Mission Education" style={{ maxWidth: '75px', borderRadius: '8px', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} loading="lazy" />
                  </a>
                  <a href="https://svge.in/" target="_blank" rel="noopener noreferrer">
                    <img src="/svge-logo.png" alt="SVGE" style={{ maxWidth: '75px', maxHeight: '75px', objectFit: 'contain', borderRadius: '8px', transition: 'transform 0.3s ease', backgroundColor: '#fff', padding: '2px' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} loading="lazy" />
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-col">
              <h4 style={{ position: 'relative', display: 'inline-block', marginBottom: '1.5rem' }}>
                Approvals & Recognitions
                <div style={{ position: 'absolute', bottom: '-8px', left: 0, width: '40px', height: '3px', backgroundColor: '#e11d48' }}></div>
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', width: '100%' }}>
                <div className="approval-card">
                  <img src="/im1.webp" alt="AICTE Approval" loading="lazy" />
                </div>
                <div className="approval-card">
                  <img src="/BUHS.jpeg" alt="Approval/Logo" loading="lazy" />
                </div>
                <div className="approval-card">
                  <img src="/aku.jpeg" alt="Approval/Logo" loading="lazy" />
                </div>
                <a href="https://ecoglowfoundation.in" target="_blank" rel="noopener noreferrer" className="approval-card" style={{ textDecoration: 'none' }}>
                  <img src="/ecoglow.webp" alt="Ecoglow" loading="lazy" />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4 style={{ position: 'relative', display: 'inline-block' }}>
                ORGANIZATION
                <div style={{ position: 'absolute', bottom: '-8px', left: 0, width: '40px', height: '3px', backgroundColor: '#e11d48' }}></div>
              </h4>
              <ul className="footer-links">
                <li><Link to="/vision-mission">Vision & Mission</Link></li>
                <li><Link to="/director-message">Director Message</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/contact-us">Contact Us</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 style={{ position: 'relative', display: 'inline-block' }}>
                STUDENT ZONE
                <div style={{ position: 'absolute', bottom: '-8px', left: 0, width: '40px', height: '3px', backgroundColor: '#e11d48' }}></div>
              </h4>
              <ul className="footer-links">
                <li><Link to="/student-verification">Student Verification</Link></li>
                <li><Link to="/marksheet-verification">Marksheet Verification</Link></li>
                <li><Link to="/admission">Online Registration</Link></li>
                <li><Link to="/admin/login" state={{ defaultTab: 'Student' }}>Student Login</Link></li>
                <li><Link to="/admin/login" state={{ defaultTab: 'Admin' }}>Admin Login</Link></li>
                <li><Link to="/admin/login" state={{ defaultTab: 'Management' }}>Management Login</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 style={{ color: '#f97316', fontWeight: '700', textTransform: 'uppercase' }}>
                IMPORTANT LINKS
              </h4>
              <ul className="footer-links">
                <li><ArrowRight size={16} /> <a href="https://www.ugc.gov.in/" target="_blank" rel="noopener noreferrer">UGC</a></li>
                <li><ArrowRight size={16} /> <a href="https://www.aicte-india.org/" target="_blank" rel="noopener noreferrer">AICTE</a></li>
                <li><ArrowRight size={16} /> <a href="https://bnrc.bihar.gov.in/" target="_blank" rel="noopener noreferrer">BNRC</a></li>
                <li><ArrowRight size={16} /> <a href="https://indiannursingcouncil.org/" target="_blank" rel="noopener noreferrer">INC</a></li>
                <li><ArrowRight size={16} /> <a href="https://buhs.ac.in/" target="_blank" rel="noopener noreferrer">BUHS</a></li>
                <li><ArrowRight size={16} /> <a href="https://akubihar.ac.in/" target="_blank" rel="noopener noreferrer">AKU</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Location</h4>
              <div className="contact-info">
                <p><MapPin size={16} /> Ankopur Yakubpur Maharajganj laheriasarai Darbhanga 846001</p>
                <p><Phone size={16} /> +91 75319 60128, +91 9341960128</p>
                <p><Mail size={16} /> bihmsdarbhanga@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '8px', textAlign: 'center' }}>
          {visitorCount !== null && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', background: 'rgba(0,0,0,0.05)', padding: '5px 15px', borderRadius: '20px' }}>
              <Users size={18} color="#f97316" />
              <span style={{ color: '#000', fontWeight: '500' }}>Total Visitors: </span>
              <span style={{ color: '#f97316', fontWeight: 'bold' }}>{visitorCount}</span>
            </div>
          )}
          <p style={{ margin: 0 }}>© 2026 Bihar Institute of Health & Management Studies. All rights reserved.</p>
          <p style={{ margin: 0, color: '#f97316', fontWeight: '600', letterSpacing: '0.5px' }}>
            Designed And Developed By Aman Kumar (Contact:{' '}
            <a
              href="mailto:amankumar.web.pc@gmail.com"
              style={{
                color: '#f97316',
                fontWeight: '700',
                textDecoration: 'none',
                background: 'linear-gradient(90deg, #f97316, #fb923c)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                borderBottom: '2px solid #f97316',
                paddingBottom: '1px',
                textShadow: 'none',
                filter: 'drop-shadow(0 0 6px rgba(249,115,22,0.7))',
                transition: 'filter 0.3s ease, letter-spacing 0.3s ease',
              }}
              onMouseEnter={e => {
                e.target.style.filter = 'drop-shadow(0 0 12px rgba(249,115,22,1))';
                e.target.style.letterSpacing = '0.8px';
              }}
              onMouseLeave={e => {
                e.target.style.filter = 'drop-shadow(0 0 6px rgba(249,115,22,0.7))';
                e.target.style.letterSpacing = '0px';
              }}
            >
              amankumar.web.pc@gmail.com
            </a>)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
