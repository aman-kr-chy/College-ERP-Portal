import React from 'react';
import { CheckCircle } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section className="about-section section-padding">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="badge">About BIHMS</span>
            <h2 className="about-title">Empowering Students to Achieve Their Dreams</h2>
            <p className="about-desc">
              Bihar Institute of Health & Management Studies (BIHMS) is a premier educational institution dedicated to providing high-quality education and practical training. We offer industry-aligned courses in Medical, Paramedical, Management, and other allied health sciences to shape the professionals of tomorrow.
            </p>
            
            <ul className="about-list">
              <li><CheckCircle size={20} className="check-icon" /> Experienced & Expert Faculty</li>
              <li><CheckCircle size={20} className="check-icon" /> Modern Infrastructure & Labs</li>
              <li><CheckCircle size={20} className="check-icon" /> Industry-aligned Curriculum</li>
              <li><CheckCircle size={20} className="check-icon" /> 100% Placement Assistance</li>
            </ul>

            <div className="stats-cards">
              <div className="stat-card purple">
                <h3>5+</h3>
                <p>Years Excellence</p>
              </div>
              <div className="stat-card yellow">
                <h3>20+</h3>
                <p>Courses Offered</p>
              </div>
              <div className="stat-card red">
                <h3>2000+</h3>
                <p>Alumni</p>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students learning" loading="lazy" />
              <div className="experience-badge">
                <strong>5+</strong> Years of Excellence
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
