import React from 'react';
import './DirectorMessage.css';

const DirectorMessage = () => {
  return (
    <div className="director-page-wrapper">
      <div className="director-header-banner">
        <div className="container">
          <h1 className="director-page-title">Director Message</h1>
          <p className="director-page-subtitle">Excellence in education guidance</p>
        </div>
      </div>

      <div className="container director-content-container">
        <div className="director-grid">
          
          {/* Left Side: Photo */}
          <div className="director-photo-side">
            <div className="director-photo-card">
              <div className="director-image-wrapper">
                <img src="/directorbihms.jpeg" alt="Sonu Kumar Mandal" className="director-image-real" />
              </div>
              <div className="director-badge">
                <h3>Sonu Kumar Mandal</h3>
                <p>Managing Director</p>
              </div>
              <div className="director-info">
                <span>Bihar Institute of Health & Management Studies (BIHMS)</span>
              </div>
            </div>
          </div>

          {/* Right Side: Message */}
          <div className="director-message-side">
            <div className="quote-box">
              <svg className="quote-icon" width="40" height="40" viewBox="0 0 24 24" fill="#0ea5e9" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 11H6C6 8.23858 8.23858 6 11 6V4C7.13401 4 4 7.13401 4 11V19H12V11H10ZM20 11H16C16 8.23858 18.2386 6 21 6V4C17.134 4 14 7.13401 14 11V19H22V11H20Z" fill="#0ea5e9"/>
              </svg>
              <p>
                "Building Educational Futures. We envision a future where every student in Bihar and across India has access to quality higher education that aligns with their aspirations and potential."
              </p>
            </div>

            <div className="message-body">
              <p><strong>Dear Students, Parents, and Esteemed Members of the Education Community,</strong></p>
              
              <p>It is my privilege to welcome you to the Bihar Institute of Health & Management Studies (BIHMS). We aim to be the most trusted education institute that bridges the gap between students and institutions, ensuring transparent and ethical admission processes that empower the next generation of professionals and leaders.</p>

              <p>In the dynamic and rapidly evolving landscape of today’s world, higher education in healthcare, management, and technical fields forms the backbone of a progressive society. At BIHMS, we recognize that choosing the right academic path is a defining moment in a student’s life.</p>
              
              <p>To ensure holistic development and academic excellence, we focus on several key pillars of study and growth:</p>
              
              <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
                <li style={{ marginBottom: '0.5rem' }}><strong>Comprehensive Academic Guidance:</strong> We provide expert counseling to help students navigate through diverse courses like Nursing, Paramedical, Pharmacy, and Management, ensuring they choose a path tailored to their skills and career goals.</li>
                <li style={{ marginBottom: '0.5rem' }}><strong>Practical Skill Development:</strong> Education must go beyond textbooks. We emphasize hands-on learning, clinical exposure, and practical training to ensure our students are industry-ready from day one.</li>
                <li style={{ marginBottom: '0.5rem' }}><strong>Ethical & Professional Values:</strong> We are committed to nurturing professionals who not only possess technical expertise but also uphold the highest standards of integrity, empathy, and professional ethics in their respective fields.</li>
                <li style={{ marginBottom: '0.5rem' }}><strong>Modern Learning Environment:</strong> By bridging the gap between students and top-tier institutions, we ensure access to modern facilities, experienced faculty, and smart classroom methodologies.</li>
              </ul>
              
              <p>Every student is unique and carries immense potential. Our role is to provide the right direction, unwavering support, and the necessary resources to help you realize your dreams. We encourage you to work hard, remain disciplined, and embrace learning with passion.</p>
              
              <p>I sincerely thank all students and parents for placing their trust in our institution. We assure you that BIHMS will continue to be a beacon of excellence in educational guidance.</p>
              
              <p>I wish all our students a bright future, a successful career, and a highly meaningful journey ahead.</p>
              
              <div className="message-signature">
                <p>With Best Wishes,</p>
                <h4>Sonu Kumar Mandal</h4>
                <p>Managing Director</p>
                <p>Bihar Institute of Health & Management Studies (BIHMS)</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default DirectorMessage;
