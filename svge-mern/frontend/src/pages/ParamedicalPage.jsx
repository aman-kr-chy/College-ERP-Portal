import React, { useEffect } from 'react';
import { HeartPulse, Target, CheckCircle2, FlaskConical, Stethoscope, Activity, Scissors, PlusCircle, Building2, Lightbulb } from 'lucide-react';
import './ParamedicalPage.css';

const ParamedicalPage = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="paramedical-page">
      {/* Banner Section */}
      <section className="paramedical-banner fade-in">
        <div className="container">
          <div className="paramedical-banner-content">
            <h1>Department of Paramedical Sciences</h1>
            <p>Preparing highly skilled healthcare professionals who play a vital role in diagnosis, treatment, rehabilitation, and patient care.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="paramedical-about section-padding fade-in">
        <div className="container">
          <div className="paramedical-about-grid">
            <div className="paramedical-about-text">
              <h2 className="section-title-large">About the Department</h2>
              <p>The Department of Paramedical Sciences is dedicated to preparing highly skilled healthcare professionals who play a vital role in diagnosis, treatment, rehabilitation, and patient care. Our programs combine classroom learning with laboratory practice, hospital training, and clinical internships to ensure students gain both theoretical knowledge and hands-on experience.</p>
              <p>With modern laboratories, experienced faculty, and affiliations with leading hospitals, we focus on developing competent healthcare professionals who can meet the growing demands of the medical industry.</p>
              
              <div className="vision-mission-box mt-4">
                <h3 className="text-primary"><Target size={24} className="mr-2" /> Vision</h3>
                <p>To provide quality paramedical education and produce competent healthcare professionals dedicated to excellence, innovation, and compassionate patient care.</p>
              </div>
            </div>
            
            <div className="paramedical-mission">
              <h3><HeartPulse size={24} className="mr-2" /> Mission</h3>
              <ul>
                <li><CheckCircle2 size={20} className="icon-check" /> Deliver high-quality healthcare education.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Develop practical and clinical skills.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Promote ethical values and professional excellence.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Prepare students for careers in hospitals, laboratories, and healthcare organizations.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Laboratory Technology Section */}
      <section className="paramedical-group-section section-padding bg-light fade-in">
        <div className="container">
          <div className="section-header text-center mb-5">
            <FlaskConical size={48} className="text-primary mb-3 mx-auto" />
            <h2 className="section-title-large">Medical Laboratory Technology</h2>
          </div>
          
          <div className="course-cards-row">
            {/* DMLT */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header dmlt-header">
                <h3>DMLT <span className="course-badge">Diploma</span></h3>
                <p>Diploma in Medical Laboratory Technology</p>
                <div className="meta-info">
                  <span>Duration: 2 Years</span>
                  <span>Eligibility: 10+2 with Science (PCB/PCM)</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">Trains students in laboratory diagnosis, medical testing, specimen collection, and laboratory management. Learn to perform diagnostic tests that help doctors identify diseases and monitor patient health.</p>
                
                <div className="details-grid">
                  <div>
                    <h4>Subjects</h4>
                    <ul>
                      <li>Human Anatomy & Physiology</li><li>Clinical Biochemistry</li><li>Microbiology</li><li>Pathology</li><li>Hematology</li><li>Blood Banking</li><li>Clinical Laboratory Techniques</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Training & Careers</h4>
                    <p><strong>Training:</strong> Hospital Lab Training, Blood Collection, Diagnostic Testing, Clinical Internship.</p>
                    <p><strong>Careers:</strong> Medical Lab Technician, Pathology Lab Technician, Blood Bank Technician, Diagnostic Lab Assistant, Research Lab Assistant.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* BMLT */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header bmlt-header">
                <h3>BMLT <span className="course-badge">Degree</span></h3>
                <p>Bachelor of Medical Laboratory Technology</p>
                <div className="meta-info">
                  <span>Duration: 4 Years</span>
                  <span>Eligibility: 10+2 with PCB/Maths</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">A four-year undergraduate program providing advanced knowledge of laboratory sciences, diagnostic technologies, and research techniques essential for disease diagnosis.</p>
                
                <div className="details-grid">
                  <div>
                    <h4>Subjects</h4>
                    <ul>
                      <li>Anatomy & Physiology</li><li>Biochemistry</li><li>Microbiology</li><li>Pathology</li><li>Immunology</li><li>Molecular Biology</li><li>Clinical Laboratory Management</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Training & Careers</h4>
                    <p><strong>Training:</strong> Clinical Lab Practice, Diagnostic Techniques, Research Projects, Hospital Internship.</p>
                    <p><strong>Careers:</strong> Senior Medical Lab Technologist, Lab Manager, Research Associate, Quality Control Officer, Healthcare Consultant.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operation Theatre Technology Section */}
      <section className="paramedical-group-section section-padding fade-in">
        <div className="container">
          <div className="section-header text-center mb-5">
            <Scissors size={48} className="text-orange mb-3 mx-auto" />
            <h2 className="section-title-large text-orange">Operation Theatre Technology</h2>
          </div>
          
          <div className="course-cards-row">
            {/* DOTA */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header dota-header">
                <h3>DOTA <span className="course-badge">Diploma</span></h3>
                <p>Diploma in Operation Theatre Assistant</p>
                <div className="meta-info">
                  <span>Duration: 2 Years</span>
                  <span>Eligibility: 10+2 with Science</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">Prepares students to assist surgeons, anesthetists, and nursing staff during surgical procedures. Covers theatre management, sterilization, surgical instruments, and patient safety.</p>
                
                <div className="details-grid single-col">
                  <div>
                    <h4>Subjects</h4>
                    <div className="tags-container mb-3">
                      <span>Operation Theatre Technology</span> <span>Human Anatomy</span> <span>Surgical Instruments</span> <span>Sterilization Techniques</span> <span>Infection Control</span> <span>Anesthesia Basics</span>
                    </div>
                    <h4>Career Opportunities</h4>
                    <div className="tags-container">
                      <span>Operation Theatre Assistant</span> <span>Surgical Assistant</span> <span>OT Technician</span> <span>Hospital Technician</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BOTT */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header bott-header">
                <h3>BOTT <span className="course-badge">Degree</span></h3>
                <p>Bachelor in Operation Theatre Technology</p>
                <div className="meta-info">
                  <span>Duration: 4 Years</span>
                  <span>Eligibility: 10+2 with PCB</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">Trains students in advanced operation theatre procedures, surgical equipment handling, patient monitoring, anesthesia support, and emergency care.</p>
                
                <div className="details-grid single-col">
                  <div>
                    <h4>Subjects</h4>
                    <div className="tags-container mb-3">
                      <span>Surgical Procedures</span> <span>Anesthesia Technology</span> <span>Operation Theatre Management</span> <span>Emergency Care</span> <span>Medical Ethics</span> <span>Critical Care</span>
                    </div>
                    <h4>Career Opportunities</h4>
                    <div className="tags-container">
                      <span>Operation Theatre Technologist</span> <span>Surgical Technologist</span> <span>Emergency Care Technologist</span> <span>OT Supervisor</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Physiotherapy Section */}
      <section className="paramedical-group-section section-padding bg-light fade-in">
        <div className="container">
          <div className="section-header text-center mb-5">
            <Activity size={48} className="text-primary mb-3 mx-auto" />
            <h2 className="section-title-large">Physiotherapy</h2>
          </div>
          
          <div className="course-cards-row">
            {/* DPT */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header dpt-header">
                <h3>DPT <span className="course-badge">Diploma</span></h3>
                <p>Diploma in Physiotherapy</p>
                <div className="meta-info">
                  <span>Duration: 2 Years</span>
                  <span>Eligibility: 10+2 with Science</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">Focused on rehabilitation, physical therapy techniques, pain management, and restoring movement in patients recovering from injury or illness.</p>
                
                <div className="details-grid single-col">
                  <div>
                    <h4>Subjects</h4>
                    <div className="tags-container mb-3">
                      <span>Anatomy</span> <span>Physiology</span> <span>Exercise Therapy</span> <span>Electrotherapy</span> <span>Rehabilitation</span> <span>Orthopedics</span>
                    </div>
                    <h4>Career Opportunities</h4>
                    <div className="tags-container">
                      <span>Physiotherapy Assistant</span> <span>Rehabilitation Technician</span> <span>Sports Therapy Assistant</span> <span>Clinical Assistant</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BPT */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header bpt-header">
                <h3>BPT <span className="course-badge">Degree</span></h3>
                <p>Bachelor of Physiotherapy</p>
                <div className="meta-info">
                  <span>Duration: 4½ Years (Including Internship)</span>
                  <span>Eligibility: 10+2 with PCB</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">Prepares students to diagnose and treat physical disabilities and movement disorders through therapeutic exercises and rehabilitation techniques.</p>
                
                <div className="details-grid">
                  <div>
                    <h4>Subjects</h4>
                    <ul>
                      <li>Anatomy & Physiology</li><li>Biomechanics</li><li>Exercise Therapy</li><li>Electrotherapy</li><li>Neurology</li><li>Orthopedics</li><li>Sports Physiotherapy</li><li>Community Rehabilitation</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Training & Careers</h4>
                    <p><strong>Training:</strong> Hospital Clinical Training, Rehabilitation Centers, Sports Clinics, Internship.</p>
                    <p><strong>Careers:</strong> Physiotherapist, Sports Physiotherapist, Rehabilitation Specialist, Clinical Physiotherapist, Consultant Physiotherapist.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Radiology & Imaging Technology Section */}
      <section className="paramedical-group-section section-padding fade-in">
        <div className="container">
          <div className="section-header text-center mb-5">
            <PlusCircle size={48} className="text-orange mb-3 mx-auto" />
            <h2 className="section-title-large text-orange">Radiology & Imaging Technology</h2>
          </div>
          
          <div className="course-cards-row">
            {/* DRIT */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header drit-header">
                <h3>DRIT <span className="course-badge">Diploma</span></h3>
                <p>Diploma in Radiology & Imaging Technology</p>
                <div className="meta-info">
                  <span>Duration: 2 Years</span>
                  <span>Eligibility: 10+2 with Science</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">Trains students in diagnostic imaging techniques such as X-ray, CT scan, MRI, and ultrasound support. Learn imaging procedures, radiation safety, and patient care.</p>
                
                <div className="details-grid single-col">
                  <div>
                    <h4>Subjects</h4>
                    <div className="tags-container mb-3">
                      <span>Human Anatomy</span> <span>Radiographic Techniques</span> <span>Radiation Physics</span> <span>Imaging Equipment</span> <span>Patient Care</span> <span>Radiation Protection</span>
                    </div>
                    <h4>Career Opportunities</h4>
                    <div className="tags-container">
                      <span>Radiology Technician</span> <span>X-ray Technician</span> <span>CT Scan Technician</span> <span>MRI Assistant</span> <span>Diagnostic Imaging Technician</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BRIT */}
            <div className="paramedical-course-card">
              <div className="paramedical-course-header brit-header">
                <h3>BRIT <span className="course-badge">Degree</span></h3>
                <p>Bachelor in Radiology & Imaging Technology</p>
                <div className="meta-info">
                  <span>Duration: 4 Years</span>
                  <span>Eligibility: 10+2 with PCB/Maths</span>
                </div>
              </div>
              <div className="paramedical-course-body">
                <p className="course-overview">Advanced education in diagnostic imaging technologies and radiological sciences with extensive practical training in hospitals and diagnostic centers.</p>
                
                <div className="details-grid">
                  <div>
                    <h4>Subjects</h4>
                    <ul>
                      <li>Radiographic Imaging</li><li>CT & MRI Technology</li><li>Ultrasonography</li><li>Radiation Physics</li><li>Nuclear Medicine</li><li>Medical Imaging Techniques</li><li>Radiology Management</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Training & Careers</h4>
                    <p><strong>Training:</strong> Diagnostic Centers, Hospital Radiology Departments, Clinical Internship, Imaging Laboratories.</p>
                    <p><strong>Careers:</strong> Radiology Technologist, MRI Technologist, CT Scan Technologist, Imaging Specialist, Diagnostic Center Manager.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer Features */}
      <section className="paramedical-features section-padding bg-light fade-in">
        <div className="container">
          <div className="features-grid">
            <div className="feature-box">
              <h3 className="mb-4"><Building2 size={28} className="mr-2 inline-icon" /> Department Facilities</h3>
              <ul className="custom-list">
                <li>Modern Diagnostic Laboratories</li>
                <li>Advanced Simulation Labs</li>
                <li>Operation Theatre Demonstration Lab</li>
                <li>Physiotherapy & Rehabilitation Lab</li>
                <li>Medical Imaging Lab</li>
                <li>Experienced Faculty</li>
                <li>Hospital-Based Clinical Training</li>
                <li>Digital Library & Smart Classrooms</li>
                <li>Internship & Placement Assistance</li>
              </ul>
            </div>
            
            <div className="feature-box highlight">
              <h3 className="mb-4"><Lightbulb size={28} className="mr-2 inline-icon" /> Why Choose Our Programs?</h3>
              <ul className="custom-list">
                <li>Industry-Oriented Curriculum</li>
                <li>Experienced Healthcare Professionals as Faculty</li>
                <li>Hands-on Clinical Training</li>
                <li>State-of-the-Art Laboratories</li>
                <li>Hospital Internships</li>
                <li>Skill Development Workshops</li>
                <li>Career Guidance & Placement Support</li>
                <li>Research and Innovation Opportunities</li>
                <li>Excellent Employment Prospects in Healthcare</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ParamedicalPage;
