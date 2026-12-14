import React, { useEffect } from 'react';
import { HeartPulse, BookOpen, UserCheck, Shield, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import './NursingPage.css';

const NursingPage = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="nursing-page">
      {/* Banner Section */}
      <section className="nursing-banner fade-in">
        <div className="container">
          <div className="nursing-banner-content">
            <h1>Nursing Department</h1>
            <p>Providing high-quality education and practical training to prepare skilled, compassionate, and ethical healthcare professionals.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="nursing-about section-padding fade-in">
        <div className="container">
          <div className="nursing-about-grid">
            <div className="nursing-about-text">
              <h2 className="section-title-large">About the Nursing Department</h2>
              <p>The Nursing Department is dedicated to providing high-quality education and practical training to prepare skilled, compassionate, and ethical healthcare professionals. Our programs combine classroom learning, laboratory practice, simulation-based education, and clinical training in hospitals to ensure students gain both theoretical knowledge and hands-on experience.</p>
              <p>With experienced faculty, modern nursing laboratories, and hospital affiliations, we focus on developing clinical competence, leadership, communication skills, and a commitment to patient-centered care. Our graduates are well-prepared to serve in hospitals, community health centers, research institutions, educational organizations, and public health sectors.</p>
            </div>
            <div className="nursing-features">
              <h3>Why Choose Our Nursing Programs?</h3>
              <ul>
                <li><CheckCircle2 size={20} className="icon-check" /> Experienced and Qualified Faculty</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Modern Nursing Skills & Simulation Labs</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Clinical Training in Affiliated Hospitals</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Smart Classrooms</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Community Health Programs</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Research and Innovation</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Personality Development</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Placement Assistance</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Safe and Supportive Learning Environment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="nursing-courses section-padding bg-light fade-in">
        <div className="container">
          <h2 className="section-title-large text-center mb-5">Our Nursing Programs</h2>
          
          {/* B.Sc. Nursing */}
          <div className="course-card">
            <div className="course-header">
              <GraduationCap size={32} className="course-icon" />
              <div>
                <h3>B.Sc. Nursing <span className="course-badge">Degree</span></h3>
                <p className="course-duration">Duration: 4 Years</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>Bachelor of Science in Nursing (B.Sc. Nursing) is a four-year undergraduate degree program that prepares students for professional nursing practice. The course focuses on patient care, disease prevention, health promotion, nursing research, and healthcare management. Students gain practical experience through clinical postings in hospitals and community healthcare settings.</p>
                <div className="course-eligibility">
                  <strong>Eligibility:</strong> Passed 10+2 with Physics, Chemistry, Biology, and English. Minimum qualifying marks as per university/regulatory authority guidelines.
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>Course Objectives</h4>
                  <ul className="custom-list">
                    <li>Develop professional nursing skills.</li>
                    <li>Provide quality patient care.</li>
                    <li>Promote preventive and community healthcare.</li>
                    <li>Build leadership and decision-making abilities.</li>
                    <li>Prepare students for advanced nursing education.</li>
                  </ul>
                </div>
                <div>
                  <h4>Subjects Covered</h4>
                  <div className="tags-container">
                    <span>Anatomy</span> <span>Physiology</span> <span>Biochemistry</span> <span>Nutrition</span> <span>Psychology</span> <span>Microbiology</span> <span>Pharmacology</span> <span>Medical-Surgical Nursing</span> <span>Child Health Nursing</span> <span>Mental Health Nursing</span> <span>Community Health Nursing</span> <span>Midwifery & Obstetrics</span> <span>Nursing Research</span> <span>Nursing Management</span>
                  </div>
                </div>
              </div>

              <div className="course-career mt-4">
                <h4>Practical Training & Career Opportunities</h4>
                <p><strong>Training:</strong> Clinical Hospital Training, Community Health Visits, Laboratory Practice, Simulation-Based Learning, Internship.</p>
                <p><strong>Careers:</strong> Registered Nurse, Staff Nurse, ICU Nurse, Operation Theatre Nurse, Emergency Nurse, Pediatric Nurse, Community Health Officer, Nursing Educator, Hospital Administrator, Research Assistant.</p>
              </div>
            </div>
          </div>

          {/* GNM */}
          <div className="course-card mt-5">
            <div className="course-header">
              <HeartPulse size={32} className="course-icon" />
              <div>
                <h3>GNM <span className="course-subtitle">(General Nursing and Midwifery)</span> <span className="course-badge">Diploma</span></h3>
                <p className="course-duration">Duration: 3 Years + 6 Months Internship</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>General Nursing and Midwifery (GNM) is a diploma program designed to prepare students for professional nursing, patient care, and midwifery services. The course emphasizes practical skills, maternal healthcare, emergency care, and community health.</p>
                <div className="course-eligibility">
                  <strong>Eligibility:</strong> Passed 10+2 from a recognized board. Admission according to institutional or regulatory authority guidelines.
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>Course Objectives</h4>
                  <ul className="custom-list">
                    <li>Train competent nursing professionals.</li>
                    <li>Develop practical patient-care skills.</li>
                    <li>Promote maternal and child healthcare.</li>
                    <li>Strengthen emergency and community health services.</li>
                  </ul>
                </div>
                <div>
                  <h4>Subjects Covered</h4>
                  <div className="tags-container">
                    <span>Anatomy & Physiology</span> <span>Nutrition</span> <span>Psychology</span> <span>Sociology</span> <span>Medical-Surgical Nursing</span> <span>Community Health Nursing</span> <span>Child Health Nursing</span> <span>Mental Health Nursing</span> <span>Midwifery</span> <span>First Aid</span> <span>Pharmacology</span>
                  </div>
                </div>
              </div>

              <div className="course-career mt-4">
                <h4>Practical Training & Career Opportunities</h4>
                <p><strong>Training:</strong> Hospital Clinical Practice, Community Health Programs, Midwifery Training, Emergency Care, Internship.</p>
                <p><strong>Careers:</strong> Staff Nurse, Community Health Nurse, Emergency Nurse, Home Healthcare Nurse, Nursing Assistant, Government Health Services, Private Hospitals, NGOs and Healthcare Organizations.</p>
              </div>
            </div>
          </div>

          {/* ANM */}
          <div className="course-card mt-5">
            <div className="course-header">
              <Shield size={32} className="course-icon" />
              <div>
                <h3>ANM <span className="course-subtitle">(Auxiliary Nurse Midwife)</span> <span className="course-badge">Diploma</span></h3>
                <p className="course-duration">Duration: 2 Years</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>Auxiliary Nurse Midwife (ANM) is a two-year diploma program focused on primary healthcare, maternal and child health, first aid, immunization, and community healthcare. ANM professionals play an important role in improving healthcare services, particularly in rural and underserved areas.</p>
                <div className="course-eligibility">
                  <strong>Eligibility:</strong> Passed 10+2 from a recognized board. Admission as per institutional or regulatory authority guidelines.
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>Course Objectives</h4>
                  <ul className="custom-list">
                    <li>Provide basic healthcare services.</li>
                    <li>Promote maternal and child health.</li>
                    <li>Support immunization and public health programs.</li>
                    <li>Improve community health awareness.</li>
                    <li>Deliver primary nursing care.</li>
                  </ul>
                </div>
                <div>
                  <h4>Subjects Covered</h4>
                  <div className="tags-container">
                    <span>Community Health Nursing</span> <span>Maternal Health</span> <span>Child Health</span> <span>Primary Healthcare</span> <span>Nutrition</span> <span>Environmental Hygiene</span> <span>First Aid</span> <span>Health Promotion</span> <span>Communicable Diseases</span> <span>Immunization</span>
                  </div>
                </div>
              </div>

              <div className="course-career mt-4">
                <h4>Practical Training & Career Opportunities</h4>
                <p><strong>Training:</strong> Community Health Centers, Primary Health Centers (PHCs), Rural Health Camps, Maternal Care Services, Home Visits.</p>
                <p><strong>Careers:</strong> ANM Nurse, Community Health Worker, Primary Health Centre Staff, Rural Healthcare Assistant, Government Health Departments, NGOs, Maternal & Child Health Programs.</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default NursingPage;
