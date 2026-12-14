import React, { useEffect } from 'react';
import { Briefcase, TrendingUp, Lightbulb, Users, Target, CheckCircle2, BookOpen, Laptop, Award } from 'lucide-react';
import './ManagementPage.css';

const ManagementPage = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="management-page">
      {/* Banner Section */}
      <section className="management-banner fade-in">
        <div className="container">
          <div className="management-banner-content">
            <h1>Department of Management</h1>
            <p>Developing future business leaders, entrepreneurs, and management professionals through quality education and industry exposure.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="management-about section-padding fade-in">
        <div className="container">
          <div className="management-about-grid">
            <div className="management-about-text">
              <h2 className="section-title-large">About the Management Department</h2>
              <p>The Department of Management is committed to developing future business leaders, entrepreneurs, and management professionals through quality education, practical learning, and industry exposure. Our programs are designed to equip students with the knowledge, skills, and confidence required to succeed in today's competitive business environment.</p>
              <p>The department emphasizes academic excellence, leadership development, innovation, critical thinking, ethical business practices, and professional growth. Students benefit from experienced faculty, case-based learning, internships, industrial visits, workshops, seminars, and placement support.</p>
              
              <div className="vision-mission-box mt-4">
                <h3 className="text-primary"><Target size={24} className="mr-2" /> Vision</h3>
                <p>To become a center of excellence in management education by nurturing competent, ethical, and innovative business leaders who contribute to sustainable economic and social development.</p>
              </div>
            </div>
            
            <div className="management-mission">
              <h3><Lightbulb size={24} className="mr-2" /> Mission</h3>
              <ul>
                <li><CheckCircle2 size={20} className="icon-check" /> Provide quality management education with global standards.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Develop leadership and entrepreneurial skills.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Encourage innovation, research, and critical thinking.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Promote ethical business values and social responsibility.</li>
                <li><CheckCircle2 size={20} className="icon-check" /> Prepare students for successful careers in the corporate world.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="management-courses section-padding bg-light fade-in">
        <div className="container">
          <h2 className="section-title-large text-center mb-5">Our Programs</h2>
          
          {/* BBA */}
          <div className="course-card">
            <div className="course-header bba-header">
              <Briefcase size={32} className="course-icon" />
              <div>
                <h3>BBA <span className="course-subtitle">(Bachelor of Business Administration)</span> <span className="course-badge">Undergraduate</span></h3>
                <p className="course-duration">Duration: 3 Years (6 Semesters)</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>The Bachelor of Business Administration (BBA) is a 3-year undergraduate degree program that provides students with a strong foundation in business management, leadership, finance, marketing, human resources, and entrepreneurship. The course combines theoretical knowledge with practical learning through case studies, presentations, internships, live projects, and industry interactions.</p>
                <p>BBA prepares students for managerial roles in business organizations and also serves as an excellent foundation for higher studies such as an MBA.</p>
                
                <div className="course-eligibility mt-3">
                  <strong>Eligibility:</strong>
                  <ul className="custom-list mt-2">
                    <li>Passed 10+2 (Higher Secondary) from a recognized board.</li>
                    <li>Minimum qualifying marks as per university/institute norms.</li>
                  </ul>
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>Course Objectives</h4>
                  <ul className="custom-list">
                    <li>Develop managerial and leadership skills.</li>
                    <li>Build a strong understanding of business principles.</li>
                    <li>Enhance communication and decision-making abilities.</li>
                    <li>Promote entrepreneurship and innovation.</li>
                    <li>Prepare students for corporate careers and higher education.</li>
                  </ul>
                </div>
                <div>
                  <h4>Career Opportunities</h4>
                  <div className="tags-container">
                    <span>Business Development Executive</span> <span>Marketing Executive</span> <span>Human Resource Executive</span> <span>Financial Analyst</span> <span>Sales Executive</span> <span>Operations Executive</span> <span>Digital Marketing Executive</span> <span>Customer Relationship Manager</span> <span>Business Analyst</span> <span>Entrepreneur</span>
                  </div>
                  <h4 className="mt-4">Higher Education after BBA</h4>
                  <div className="tags-container">
                    <span>MBA</span> <span>PGDM</span> <span>M.Com</span> <span>CFA</span> <span>CS</span> <span>CA</span> <span>Digital Marketing Certifications</span>
                  </div>
                </div>
              </div>

              <div className="semesters-section mt-4">
                <h4>Semester-wise Subjects</h4>
                <div className="semester-grid">
                  <div className="semester-box">
                    <h5>Semester I</h5>
                    <ul>
                      <li>Principles of Management</li><li>Business Economics</li><li>Business Mathematics</li><li>Financial Accounting</li><li>Business Communication</li><li>Computer Fundamentals</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester II</h5>
                    <ul>
                      <li>Organizational Behaviour</li><li>Business Statistics</li><li>Marketing Management</li><li>Cost Accounting</li><li>Environmental Studies</li><li>Business Law</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester III</h5>
                    <ul>
                      <li>Human Resource Management</li><li>Financial Management</li><li>Business Environment</li><li>Consumer Behaviour</li><li>Entrepreneurship Development</li><li>Research Methodology</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester IV</h5>
                    <ul>
                      <li>Production & Operations Management</li><li>Management Information System (MIS)</li><li>Corporate Accounting</li><li>Business Ethics</li><li>Retail Management</li><li>E-Commerce</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester V</h5>
                    <ul>
                      <li>Strategic Management</li><li>International Business</li><li>Digital Marketing</li><li>Investment Management</li><li>Supply Chain Management</li><li>Project Management</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester VI</h5>
                    <ul>
                      <li>Business Analytics</li><li>Leadership & Team Management</li><li>Corporate Governance</li><li>Business Policy</li><li>Internship</li><li>Project Report</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* MBA */}
          <div className="course-card mt-5">
            <div className="course-header mba-header">
              <TrendingUp size={32} className="course-icon" />
              <div>
                <h3>MBA <span className="course-subtitle">(Master of Business Administration)</span> <span className="course-badge">Postgraduate</span></h3>
                <p className="course-duration">Duration: 2 Years (4 Semesters)</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>The Master of Business Administration (MBA) is a 2-year postgraduate degree program designed to develop advanced managerial, analytical, and leadership skills. The program prepares students for senior management positions across industries through practical learning, internships, research, and industry interaction.</p>
                <p>Students can choose from various specializations according to their career interests.</p>
                
                <div className="course-eligibility mt-3">
                  <strong>Eligibility:</strong>
                  <ul className="custom-list mt-2">
                    <li>Bachelor's Degree in any discipline from a recognized university.</li>
                    <li>Minimum qualifying marks as per university/institute norms.</li>
                    <li>Admission may be based on entrance examinations, interviews, or merit as per institutional policy.</li>
                  </ul>
                </div>
              </div>
              
              <div className="course-details-grid">
                <div>
                  <h4>MBA Specializations</h4>
                  <ul className="custom-list double-column">
                    <li>Marketing Management</li>
                    <li>Finance Management</li>
                    <li>Human Resource Management</li>
                    <li>Operations Management</li>
                    <li>Information Technology</li>
                    <li>Business Analytics</li>
                    <li>International Business</li>
                    <li>Healthcare Management</li>
                    <li>Retail Management</li>
                    <li>Entrepreneurship</li>
                    <li>Supply Chain Management</li>
                  </ul>
                </div>
                <div>
                  <h4>Career Opportunities</h4>
                  <div className="tags-container">
                    <span>Business Management</span> <span>Banking & Finance</span> <span>Marketing & Sales</span> <span>Human Resource Management</span> <span>Information Technology</span> <span>Consulting</span> <span>Operations & Supply Chain</span> <span>Healthcare Management</span> <span>Retail & E-Commerce</span> <span>Government Organizations</span> <span>Startups</span>
                  </div>
                  <h4 className="mt-4">Popular Job Roles</h4>
                  <div className="tags-container">
                    <span>Marketing Manager</span> <span>Finance Manager</span> <span>HR Manager</span> <span>Operations Manager</span> <span>Business Analyst</span> <span>Project Manager</span> <span>Product Manager</span> <span>Investment Analyst</span> <span>Digital Marketing Manager</span> <span>Management Consultant</span> <span>Branch Manager</span>
                  </div>
                </div>
              </div>

              <div className="semesters-section mt-4">
                <h4>Semester-wise Subjects</h4>
                <div className="semester-grid">
                  <div className="semester-box">
                    <h5>Semester I</h5>
                    <ul>
                      <li>Principles of Management</li><li>Managerial Economics</li><li>Accounting for Managers</li><li>Organizational Behaviour</li><li>Business Communication</li><li>Quantitative Techniques</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester II</h5>
                    <ul>
                      <li>Financial Management</li><li>Marketing Management</li><li>Human Resource Management</li><li>Operations Management</li><li>Business Research Methods</li><li>Management Information Systems</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester III</h5>
                    <ul>
                      <li>Strategic Management</li><li>International Business</li><li>Business Analytics</li><li>Elective Subjects (Based on Specialization)</li><li>Summer Internship</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester IV</h5>
                    <ul>
                      <li>Entrepreneurship Development</li><li>Corporate Governance</li><li>Project Management</li><li>Dissertation/Research Project</li><li>Viva Voce</li><li>Industry Project</li>
                    </ul>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
          
          
          
          {/* BCA */}
          <div className="course-card mt-5">
            <div className="course-header bca-header">
              <Laptop size={32} className="course-icon" />
              <div>
                <h3>BCA <span className="course-subtitle">(Bachelor of Computer Applications)</span> <span className="course-badge">Undergraduate</span></h3>
                <p className="course-duration">Duration: 3 Years (6 Semesters)</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>BCA is an undergraduate degree program focused on computer applications, programming, software development, databases, web technologies, networking, operating systems, and emerging technologies. It combines theoretical knowledge with practical laboratory work, projects, and industry-oriented skills.</p>
                <p>Students develop programming and problem-solving skills and learn how software applications are designed, developed, tested, and maintained.</p>
                
                <div className="course-eligibility mt-3">
                  <strong>Eligibility:</strong>
                  <ul className="custom-list mt-2">
                    <li>10+2 / equivalent from a recognized board.</li>
                    <li>Exact minimum marks and Mathematics requirements depend on the university.</li>
                  </ul>
                </div>
              </div>
              
              <div className="course-details-grid mt-4">
                <div>
                  <h4>Course Objectives</h4>
                  <ul className="custom-list">
                    <li>Build strong foundations in computer applications.</li>
                    <li>Develop programming and problem-solving skills.</li>
                    <li>Provide practical knowledge of software development.</li>
                    <li>Teach web and application development.</li>
                    <li>Introduce networking and operating systems.</li>
                    <li>Prepare students for employment in the IT industry.</li>
                    <li>Prepare students for higher education such as MCA.</li>
                  </ul>
                </div>
                <div>
                  <h4>Career Opportunities</h4>
                  <div className="tags-container">
                    <span>Software Developer</span> <span>Web Developer</span> <span>Full Stack Developer</span> <span>Java Developer</span> <span>Python Developer</span> <span>Database Administrator</span> <span>System Administrator</span> <span>Cloud Support Engineer</span> <span>Cybersecurity Analyst</span> <span>Data Analyst</span> <span>QA/Test Engineer</span>
                  </div>
                  <h4 className="mt-4">Higher Education after BCA</h4>
                  <div className="tags-container">
                    <span>MCA</span> <span>MSc Computer Science</span> <span>MSc IT</span> <span>MBA IT</span> <span>PG Diploma in Data Science</span> <span>Certifications in Cloud Computing</span>
                  </div>
                </div>
              </div>

              <div className="course-details-grid mt-4">
                <div>
                  <h4>Skills Students Develop</h4>
                  <div className="tags-container">
                    <span>C / C++</span> <span>Java</span> <span>Python</span> <span>HTML / CSS</span> <span>JavaScript</span> <span>SQL</span> <span>Data Structures</span> <span>Algorithms</span> <span>Git/GitHub</span> <span>Cloud Computing</span> <span>AI/ML Fundamentals</span>
                  </div>
                </div>
                <div>
                  <h4>Practical/Lab Components</h4>
                  <ul className="custom-list double-column">
                    <li>C / C++ Programming Lab</li>
                    <li>Java / Python Lab</li>
                    <li>Web Development Lab</li>
                    <li>Database/SQL Lab</li>
                    <li>Full Stack Development Lab</li>
                    <li>Networking Lab</li>
                    <li>Major Project Work</li>
                    <li>Internship / Industrial Training</li>
                  </ul>
                </div>
              </div>

              <div className="semesters-section mt-4">
                <h4>Semester-wise Syllabus</h4>
                <div className="semester-grid">
                  <div className="semester-box">
                    <h5>Semester I � Computer Fundamentals</h5>
                    <ul>
                      <li>Computer Fundamentals</li>
                      <li>Programming in C</li>
                      <li>Programming in C Lab</li>
                      <li>Digital Computer Fundamentals</li>
                      <li>Mathematics for Computing</li>
                      <li>Communication Skills / English</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester II � Data Structures & OS</h5>
                    <ul>
                      <li>Data Structures & Lab</li>
                      <li>Object-Oriented Programming (C++)</li>
                      <li>C++ Programming Lab</li>
                      <li>Operating Systems</li>
                      <li>Discrete Mathematics</li>
                      <li>Database Fundamentals</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester III � Database & Web</h5>
                    <ul>
                      <li>Database Management System & Lab</li>
                      <li>Java Programming & Lab</li>
                      <li>Web Technologies & Lab</li>
                      <li>Computer Organization</li>
                      <li>Software Engineering</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester IV � Advanced Prog & Networking</h5>
                    <ul>
                      <li>Computer Networks</li>
                      <li>Python Programming & Lab</li>
                      <li>Advanced Java & Lab</li>
                      <li>Linux Operating System</li>
                      <li>Probability & Statistics</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester V � Advanced Technologies</h5>
                    <ul>
                      <li>Project Management</li>
                      <li>AI Fundamentals</li>
                      <li>Cloud Computing</li>
                      <li>Cyber Security</li>
                      <li>Mobile/Web App Development Lab</li>
                      <li>Minor Project</li>
                    </ul>
                  </div>
                  <div className="semester-box">
                    <h5>Semester VI � Project & Industry Prep</h5>
                    <ul>
                      <li>Major Project</li>
                      <li>Project Viva</li>
                      <li>Internship / Industrial Training</li>
                      <li>Data Analytics / Emerging Tech</li>
                      <li>Professional Skills</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* MCA */}
          <div className="course-card mt-5">
            <div className="course-header mca-header">
              <Laptop size={32} className="course-icon" />
              <div>
                <h3>MCA <span className="course-subtitle">(Master of Computer Applications)</span> <span className="course-badge">Postgraduate</span></h3>
                <p className="course-duration">Duration: 2 Years (4 Semesters)</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>The Master of Computer Applications (MCA) is a 2-year postgraduate program focused on advanced software engineering, database management, and modern programming languages.</p>
              </div>
            </div>
          </div>

          {/* PGDM */}
          <div className="course-card mt-5">
            <div className="course-header pgdm-header">
              <Award size={32} className="course-icon" />
              <div>
                <h3>PGDM <span className="course-subtitle">(Post Graduate Diploma in Management)</span> <span className="course-badge">Postgraduate</span></h3>
                <p className="course-duration">Duration: 2 Years</p>
              </div>
            </div>
            <div className="course-body">
              <div className="course-overview">
                <h4>Course Overview</h4>
                <p>The PGDM program provides practical, industry-focused management education designed to build dynamic business leaders for the corporate world.</p>
              </div>
            </div>
          </div>

          {/* Practical Learning */}
          <div className="practical-learning mt-5">
            <h3 className="text-center mb-4"><BookOpen size={28} className="mr-2 inline-icon" /> Practical Learning & Industry Exposure</h3>
            <div className="tags-container justify-center">
              <span>Business Case Studies</span> <span>Industry Visits</span> <span>Live Projects</span> <span>Group Discussions</span> <span>Business Presentations</span> <span>Internship Programs</span> <span>Entrepreneurship Workshops</span> <span>Skill Development Sessions</span> <span>Corporate Internships</span> <span>Business Simulations</span> <span>Case Study Analysis</span> <span>Research Projects</span> <span>Leadership Development Programs</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default ManagementPage;
