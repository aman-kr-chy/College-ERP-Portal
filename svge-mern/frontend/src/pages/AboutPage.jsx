import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, GraduationCap, Building, BookOpen, Users, Phone, Shield, Award, Stethoscope, Briefcase, Pill, HeartPulse, Leaf } from 'lucide-react';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page-container">
      <TopBar />
      <LogoHeader />
      <Navbar />
      
      <div className="container">
        {/* Banner Section */}
        <section className="ap-banner fade-in">
          <h1>Top Nursing And management College of DARBHANGA</h1>
          <p>Trusted education institute guiding students across all Bihar districts since 2005. Specialized support for Darbhanga region.</p>
        </section>

        {/* Our Purpose Section */}
        <section className="section-padding">
          <div className="ap-section-title-wrapper fade-in">
            <h2 className="ap-section-title">Our <span>Purpose</span></h2>
            <p className="ap-section-subtitle">Guiding students toward their ideal educational path with integrity and expertise</p>
          </div>



          <div className="ap-purpose-card fade-in">
            <div className="ap-purpose-content">
              <span className="ap-tag">Our Vision</span>
              <h3>Building Educational Futures</h3>
              <p>We envision a future where every student in Bihar and across India has access to quality higher education that aligns with their aspirations and potential.</p>
              <p>We aim to be the most trusted education institute that bridges the gap between students and institutions, ensuring transparent and ethical admission processes that empower the next generation of professionals and leaders.</p>
              <div className="ap-feature">
                <div className="ap-feature-icon"><Award size={20} /></div>
                <div className="ap-feature-text">Excellence in education guidance</div>
              </div>
              <div className="director-info" style={{ marginTop: '1.5rem', borderLeft: '4px solid #0891b2', paddingLeft: '1.25rem', paddingTop: '0.25rem', paddingBottom: '0.25rem' }}>
                <h4 style={{ margin: 0, fontSize: '1.3rem', color: '#0f172a', fontWeight: '800', letterSpacing: '0.5px' }}>Sonu Kumar Mandal</h4>
                <p style={{ margin: '0.25rem 0 0 0', color: '#0891b2', fontSize: '0.95rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Managing Director</p>
              </div>
            </div>
            <div className="ap-purpose-image">
              <img src="/directorbihms.jpeg" alt="Vision" loading="lazy" />
            </div>
          </div>
        </section>

        {/* Serving Districts Section */}
        <section className="ap-districts-box fade-in">
          <h2 className="ap-districts-title">Serving All Bihar Districts</h2>
          <div className="ap-districts-grid">
            <div className="ap-district-item"><MapPin size={18} /> Darbhanga</div>
            <div className="ap-district-item"><MapPin size={18} /> Madhubani</div>
            <div className="ap-district-item"><MapPin size={18} /> Patna</div>
            <div className="ap-district-item"><MapPin size={18} /> Muzaffarpur</div>
            <div className="ap-district-item"><MapPin size={18} /> Samastipur</div>
            <div className="ap-district-item"><MapPin size={18} /> Sitamarhi</div>
            <div className="ap-district-item"><MapPin size={18} /> Begusarai</div>
            <div className="ap-district-item"><MapPin size={18} /> Purnia</div>
            <div className="ap-district-item"><MapPin size={18} /> Gaya</div>
            <div className="ap-district-item"><MapPin size={18} /> Bhagalpur</div>
          </div>
        </section>

        {/* Experts Section */}
        <section className="ap-experts-section fade-in">
          <div className="ap-experts-content">
            <h2>Bihar Education Experts</h2>
            <p>As Darbhanga's premier education institute, we've helped 2000+ students from Madhubani, Samastipur, Sitamarhi and across Bihar secure admissions in top colleges. Our deep understanding of regional education ecosystems sets us apart.</p>

          </div>
          <div className="ap-experts-image">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Education Guidance" loading="lazy" />
          </div>
        </section>

        {/* Bihar-Specific Services */}
        <section className="fade-in">
          <h2 className="ap-services-title">Bihar-Specific Services</h2>
          <div className="ap-services-grid">
            <div className="ap-service-card">
              <div className="ap-service-icon"><GraduationCap size={28} /></div>
              <h4>District-Specific Counseling</h4>
              <p>Local expertise for Darbhanga & Madhubani colleges plus statewide coverage across Bihar.</p>
            </div>
            <div className="ap-service-card">
              <div className="ap-service-icon"><Building size={28} /></div>
              <h4>Admission Support</h4>
              <p>Complete assistance with Bihar-specific documentation and application processes.</p>
            </div>
            <div className="ap-service-card">
              <div className="ap-service-icon"><BookOpen size={28} /></div>
              <h4>Course Selection</h4>
              <p>Expert advice on top courses in Darbhanga/Madhubani engineering and medical colleges.</p>
            </div>
          </div>
        </section>

        {/* Popular Courses */}
        <section className="fade-in">
          <h2 className="ap-courses-title">Popular Courses in North Bihar</h2>
          <div className="ap-courses-grid">
            <div className="ap-course-card">
              <Stethoscope size={24} className="ap-course-icon" />
              <h4>Medical</h4>
              <p>BIHMS Darbhanga</p>
            </div>

            <div className="ap-course-card">
              <Briefcase size={24} className="ap-course-icon" />
              <h4>Management</h4>
              <p>BIHMS Darbhanga</p>
            </div>
            <div className="ap-course-card">
              <Pill size={24} className="ap-course-icon" />
              <h4>Pharmacy</h4>
              <p>BIHMS Darbhanga</p>
            </div>
            <div className="ap-course-card">
              <HeartPulse size={24} className="ap-course-icon" />
              <h4>Paramedical</h4>
              <p>BIHMS Darbhanga</p>
            </div>

          </div>
        </section>

        {/* CTA Box */}
        <section className="ap-cta-box fade-in">
          <h2 className="ap-cta-title">Admission Help in Your District?</h2>
          <p className="ap-cta-subtitle">Specializing in Darbhanga & Madhubani admissions with statewide coverage. Get local expertise for your district:</p>
          <div className="ap-cta-pills">
            <span className="ap-cta-pill">Darbhanga Students</span>
            <span className="ap-cta-pill">Madhubani Students</span>
            <span className="ap-cta-pill">Other Districts</span>
          </div>
          <Link to="/contact-us" className="ap-cta-btn" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Free Counseling Session
          </Link>
        </section>

      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
