import React from 'react';
import './VisionMission.css';
import { Target, Eye, Compass, Award, BookOpen, Users } from 'lucide-react';

const VisionMission = () => {
  return (
    <div className="vm-page-wrapper">
      <div className="vm-header-banner">
        <div className="container">
          <h1 className="vm-page-title">Vision & Mission</h1>
          <p className="vm-page-subtitle">Guiding principles for academic excellence</p>
        </div>
      </div>

      <div className="container vm-content-container">
        
        {/* Our Vision Section */}
        <section className="vm-section">
          <div className="vm-section-header">
            <Eye className="vm-icon vision-icon" size={40} />
            <h2>Our Vision</h2>
          </div>
          <div className="vm-card vision-card">
            <p className="vm-statement">
              "To be a premier educational institution recognized globally for academic excellence, innovative teaching, and shaping socially responsible leaders of tomorrow."
            </p>
            <ul className="vm-points-list">
              <li>
                <div className="point-icon"><Compass size={20} /></div>
                <div>
                  <strong>Empowering Future Generations:</strong> Creating a knowledge-driven ecosystem where students are encouraged to innovate, explore, and excel in their chosen fields.
                </div>
              </li>
              <li>
                <div className="point-icon"><Award size={20} /></div>
                <div>
                  <strong>Excellence in Healthcare & Management:</strong> Establishing benchmark standards in nursing, paramedical, and management education across the nation.
                </div>
              </li>
              <li>
                <div className="point-icon"><Users size={20} /></div>
                <div>
                  <strong>Inclusive Growth:</strong> Providing accessible and affordable quality education to students from all diverse backgrounds, ensuring no talent goes unrecognized.
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Our Mission Section */}
        <section className="vm-section">
          <div className="vm-section-header">
            <Target className="vm-icon mission-icon" size={40} />
            <h2>Our Mission</h2>
          </div>
          <div className="vm-card mission-card">
            <p className="vm-statement">
              "Our mission is to provide high-quality education through a blend of theoretical knowledge, practical skills, and ethical values, enabling students to build successful professional careers."
            </p>
            <ul className="vm-points-list">
              <li>
                <div className="point-icon"><BookOpen size={20} /></div>
                <div>
                  <strong>Quality Education & Training:</strong> Delivering curriculum that matches industry standards and equips students with practical, hands-on experience.
                </div>
              </li>
              <li>
                <div className="point-icon"><Users size={20} /></div>
                <div>
                  <strong>Holistic Student Development:</strong> Focusing on personality development, communication skills, and leadership qualities alongside academic rigor.
                </div>
              </li>
              <li>
                <div className="point-icon"><Award size={20} /></div>
                <div>
                  <strong>Ethical Professionalism:</strong> Nurturing compassion, integrity, and a strong sense of professional ethics in our future healthcare and management professionals.
                </div>
              </li>
              <li>
                <div className="point-icon"><Compass size={20} /></div>
                <div>
                  <strong>Career Support & Guidance:</strong> Acting as a reliable bridge between students and top-tier institutions/employers, ensuring a smooth transition into successful careers.
                </div>
              </li>
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
};

export default VisionMission;
