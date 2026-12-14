import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Star } from 'lucide-react';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <section className="hero-banner">
      <div className="container hero-banner-grid">
        <div className="hero-banner-content">
          <div className="location-badge fade-in">
            <MapPin size={16} /> Bihar's Leading Educational Hub
          </div>
          <h1 className="banner-title fade-in">
            Shape Your Future with <span className="text-orange">BIHMS</span>
          </h1>
          <p className="banner-subtitle fade-in">
            We provide expert guidance and comprehensive admission support for top colleges and universities across India. Your dream career starts here.
          </p>
          <div className="banner-actions fade-in">
            <Link to="/admission" className="btn-primary">Apply Online</Link>
            <Link to="/contact-us" className="btn-orange">Talk to an Expert</Link>
          </div>
          <div className="trust-badges fade-in">
            <div className="trust-badge">
              <ShieldCheck size={20} className="text-primary" /> BNRC AFFILIATED
            </div>
            <div className="trust-badge">
              <Star size={20} className="text-orange-btn" /> AICTE APPROVED
            </div>
          </div>
        </div>
        
        <div className="hero-banner-visual">
          <div className="glass-card">
            <h3>Academic Disciplines</h3>
            <ul className="discipline-list">
              <li>👩‍⚕️ Nursing</li>
              <li>💼 Management</li>
              <li>📜 Diploma</li>
              <li>🚑 Paramedical</li>
            </ul>
            <div className="glass-stats">
              <div className="g-stat">
                <h4>50+</h4>
                <span>Courses</span>
              </div>
              <div className="g-stat">
                <h4>100%</h4>
                <span>Assistance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Wave SVG */}
      <div className="wave-divider">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.06,130.83,119.5,193.39,105.7,238.13,95.83,280.9,76.54,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroBanner;
