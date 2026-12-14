import React, { useEffect } from 'react';
import { Award, Briefcase, Zap, Settings, Target, CheckCircle2, BookOpen, Layers } from 'lucide-react';
import './DiplomaPage.css';

const DiplomaPage = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="diploma-page">
      {/* Banner Section */}
      <section className="diploma-banner fade-in">
        <div className="container">
          <div className="diploma-banner-content">
            <h1>Department of Diploma Studies</h1>
            <p>Providing career-oriented and skill-based education designed to prepare students for technical and professional careers.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="diploma-about section-padding fade-in">
        <div className="container">
          <div className="diploma-about-grid">
            <div className="diploma-about-text">
              <h2 className="section-title-large">About the Diploma Engineering Department</h2>
              <p>The Department of Diploma Studies provides career-oriented and skill-based education designed to prepare students for technical and professional careers. Our diploma programs emphasize practical learning, industry exposure, and hands-on training, enabling students to develop the technical knowledge and problem-solving skills required in today's competitive job market.</p>
              <p>With experienced faculty, modern laboratories, workshops, and industry collaborations, students receive quality education that prepares them for employment or higher education.</p>
              
              <div className="vision-mission-box mt-4">
                <h3 className="text-primary"><Target size={24} className="mr-2" /> Vision</h3>
                <p>To develop skilled professionals through quality technical education, innovation, and practical training.</p>
              </div>
            </div>
            
            <div className="diploma-mission">
              <h3><Zap size={24} className="mr-2" /> Mission</h3>
              <ul>
                <li><CheckCircle2 size={20} className="icon-check" /> Deliver industry-focused education.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Promote practical and technical skills.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Encourage innovation and entrepreneurship.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Prepare students for successful careers and higher education.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="diploma-courses section-padding bg-light fade-in">
        <div className="container">
          <h2 className="section-title-large text-center mb-5">Our Programs</h2>
          
          {/* Diploma */}
          <div className="course-card">
            <div className="course-header diploma-header">
              <Award size={32} className="course-icon" />
              <div>
                <h3>Diploma Engineering <span className="course-badge">Professional</span></h3>
                <p className="course-duration">Duration: 1–3 Years (Depending on the course)</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>A Diploma is a professional program that provides practical knowledge and technical skills in a specific field. It is designed for students who want to gain job-ready skills in a shorter duration than a traditional degree program.</p>
                
                <div className="course-eligibility mt-3">
                  <strong>Eligibility:</strong>
                  <ul className="custom-list mt-2">
                    <li>10th Pass or 10+2 Pass (Varies by program)</li>
                  </ul>
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>Course Objectives</h4>
                  <ul className="custom-list">
                    <li>Develop practical and technical skills.</li>
                    <li>Build industry-relevant knowledge.</li>
                    <li>Prepare students for employment.</li>
                    <li>Enhance problem-solving and communication skills.</li>
                  </ul>
                </div>
                <div>
                  <h4>Popular Diploma Programs</h4>
                  <div className="tags-container">
                    <span>Computer Applications (DCA)</span> <span>Information Technology</span> <span>Business Management</span> <span>Hotel Management</span> <span>Fashion Designing</span> <span>Graphic Design</span> <span>Healthcare Management</span> <span>Digital Marketing</span> <span>Electrical Engineering</span> <span>Mechanical Engineering</span> <span>Civil Engineering</span>
                  </div>
                </div>
              </div>

              <div className="course-career mt-4">
                <h4>Practical Training & Career Opportunities</h4>
                <p><strong>Training:</strong> Laboratory Sessions, Workshops, Industrial Visits, Projects, Internship (Course-specific).</p>
                <p><strong>Careers:</strong> Technician, Office Executive, Computer Operator, Technical Assistant, Customer Support Executive, Junior Engineer (for technical diplomas), Entrepreneur.</p>
              </div>
            </div>
          </div>

          {/* Advanced Diploma */}
          <div className="course-card mt-5">
            <div className="course-header adv-diploma-header">
              <Layers size={32} className="course-icon" />
              <div>
                <h3>Advanced Diploma <span className="course-badge">Specialized</span></h3>
                <p className="course-duration">Duration: 1–2 Years</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>An Advanced Diploma is a higher-level professional qualification that builds on the knowledge gained through a diploma or equivalent qualification. It focuses on advanced technical skills, leadership, and specialization in a chosen field.</p>
                
                <div className="course-eligibility mt-3">
                  <strong>Eligibility:</strong>
                  <ul className="custom-list mt-2">
                    <li>Diploma or 10+2 (depending on the course and institution)</li>
                  </ul>
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>Course Objectives</h4>
                  <ul className="custom-list">
                    <li>Gain advanced professional knowledge.</li>
                    <li>Develop specialized technical expertise.</li>
                    <li>Improve leadership and management skills.</li>
                    <li>Prepare students for higher-level job roles.</li>
                  </ul>
                </div>
                <div>
                  <h4>Popular Advanced Diploma Programs</h4>
                  <div className="tags-container">
                    <span>Computer Applications</span> <span>Information Technology</span> <span>Digital Marketing</span> <span>Cyber Security</span> <span>Hotel Management</span> <span>Business Management</span> <span>Fashion Design</span> <span>Animation & Multimedia</span>
                  </div>
                </div>
              </div>

              <div className="course-career mt-4">
                <h4>Practical Training & Career Opportunities</h4>
                <p><strong>Training:</strong> Industry Projects, Advanced Laboratory Work, Internship, Case Studies, Skill Development Workshops.</p>
                <p><strong>Careers:</strong> Senior Technician, IT Support Specialist, Digital Marketing Executive, Graphic Designer, Business Executive, Project Coordinator, Technical Supervisor.</p>
              </div>
            </div>
          </div>

          {/* Polytechnic */}
          <div className="course-card mt-5">
            <div className="course-header polytechnic-header">
              <Settings size={32} className="course-icon" />
              <div>
                <h3>Polytechnic <span className="course-badge">Technical</span></h3>
                <p className="course-duration">Duration: 3 Years (6 Semesters)</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>A Polytechnic Diploma is a technical education program that provides students with engineering knowledge and practical skills. It prepares students for careers in engineering, manufacturing, construction, information technology, and industrial sectors. Polytechnic graduates can also pursue higher education through lateral entry into engineering degree programs.</p>
                
                <div className="course-eligibility mt-3">
                  <strong>Eligibility:</strong>
                  <ul className="custom-list mt-2">
                    <li>Passed 10th Standard from a recognized board.</li>
                    <li>Admission based on merit or entrance examination as per state or institutional guidelines.</li>
                  </ul>
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>Popular Polytechnic Branches</h4>
                  <ul className="custom-list double-column">
                    <li>Civil Engineering</li>
                    <li>Mechanical Engineering</li>
                    <li>Electrical Engineering</li>
                    <li>Computer Engineering</li>
                    <li>Information Technology</li>
                    <li>Electronics & Communication</li>
                    <li>Automobile Engineering</li>
                    <li>Chemical Engineering</li>
                    <li>AI & Machine Learning</li>
                    <li>Robotics Engineering</li>
                  </ul>
                </div>
                <div>
                  <h4>Career Opportunities</h4>
                  <div className="tags-container">
                    <span>Junior Engineer (JE)</span> <span>Site Engineer</span> <span>CAD Designer</span> <span>Production Supervisor</span> <span>Maintenance Engineer</span> <span>Quality Control Technician</span> <span>Service Engineer</span> <span>Technical Officer</span> <span>Government Technical Jobs</span> <span>Private Manufacturing Industries</span>
                  </div>
                  <h4 className="mt-4">Higher Education after Polytechnic</h4>
                  <div className="tags-container">
                    <span>B.Tech/B.E. (Lateral Entry)</span> <span>Advanced Diploma Programs</span> <span>Professional Certifications</span> <span>Technical Skill Development</span>
                  </div>
                </div>
              </div>

              <div className="semesters-section mt-4">
                <h4>Subjects Covered & Training</h4>
                <div className="semester-grid">
                  <div className="semester-box">
                    <h5>Core Subjects</h5>
                    <ul>
                      <li>Engineering Mathematics</li><li>Engineering Physics</li><li>Engineering Chemistry</li><li>Computer Fundamentals</li><li>Engineering Drawing</li><li>Workshop Practice</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Technical Subjects</h5>
                    <ul>
                      <li>Electrical Technology</li><li>Mechanical Engineering</li><li>Programming Languages</li><li>Project Work</li><li>Industrial Training</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Practical Training</h5>
                    <ul>
                      <li>Engineering Workshops</li><li>Laboratory Sessions</li><li>Industrial Visits</li><li>Mini Projects</li><li>Major Project</li><li>Industrial Internship</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
          {/* Facilities */}
          <div className="department-facilities mt-5">
            <h3 className="text-center mb-4"><BookOpen size={28} className="mr-2 inline-icon" /> Department Facilities</h3>
            <div className="tags-container justify-center">
              <span>Smart Classrooms</span> <span>Advanced Computer Labs</span> <span>Engineering Workshops</span> <span>Modern Laboratories</span> <span>High-Speed Internet & Wi-Fi</span> <span>Digital Library</span> <span>Seminar & Conference Hall</span> <span>Placement & Training Cell</span> <span>Industry Collaboration</span> <span>Internship Support</span> <span>Career Counseling</span> <span>Soft Skills & Personality Development</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default DiplomaPage;
