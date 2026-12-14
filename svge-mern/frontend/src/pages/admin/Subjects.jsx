import React, { useState, useEffect } from 'react';
import { BookOpen, Award, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { subjectsData, gradePoints } from '../../data/subjectsData';
import './Subjects.css';

const Subjects = () => {
  const [activeCourse, setActiveCourse] = useState(subjectsData[0]);
  const [expandedSemesters, setExpandedSemesters] = useState({ 0: true });

  useEffect(() => {
    setExpandedSemesters({ 0: true });
  }, [activeCourse]);

  const toggleSemester = (index) => {
    setExpandedSemesters(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="dashboard-content subjects-dashboard">
      <div className="dashboard-header animated-header">
        <div className="header-title-wrapper">
          <div className="header-icon-container">
            <BookOpen size={28} className="text-white" />
          </div>
          <div>
            <h1 className="gradient-text">Curriculum & Subjects</h1>
            <p>Explore course structures, semesters, and detailed subject credits</p>
          </div>
        </div>
      </div>

      <div className="subjects-layout">
        {/* Sidebar for Course Selection */}
        <div className="course-sidebar">
          <h3>Courses</h3>
          <ul>
            {subjectsData.map((courseItem, index) => (
              <li 
                key={index} 
                className={activeCourse.course === courseItem.course ? 'active' : ''}
                onClick={() => setActiveCourse(courseItem)}
              >
                <div className="course-name">{courseItem.course}</div>
                {courseItem.duration && <div className="course-duration">{courseItem.duration}</div>}
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content Area */}
        <div className="course-content">
          <div className="course-content-header">
            <h2>{activeCourse.course}</h2>
            {activeCourse.duration && <span><CheckCircle size={16} /> {activeCourse.duration}</span>}
          </div>

          <div className="semesters-container">
            {activeCourse.semesters.map((sem, sIndex) => (
              <div key={sIndex} className={`semester-card fade-in ${expandedSemesters[sIndex] ? 'expanded' : ''}`} style={{ animationDelay: `${sIndex * 0.1}s` }}>
                <div 
                  className="semester-header interactive-header" 
                  onClick={() => toggleSemester(sIndex)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {expandedSemesters[sIndex] ? <ChevronUp size={20} className="text-slate-500" /> : <ChevronDown size={20} className="text-slate-500" />}
                    <h3>{sem.semester}</h3>
                  </div>
                  {sem.totalCredits && <span className="credits-badge">Total Credits: {sem.totalCredits}</span>}
                </div>
                
                {expandedSemesters[sIndex] && (
                  <div className="semester-body animation-slide-down">
                    <table className="subjects-table">
                      <thead>
                        <tr>
                          <th>Subject Name</th>
                          <th>Code</th>
                          <th style={{ textAlign: 'right' }}>Credits</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sem.subjects && sem.subjects.length > 0 ? (
                          sem.subjects.map((sub, idx) => (
                            <tr key={idx} className="subject-row">
                              <td>
                                <div className="subject-name">
                                  <BookOpen size={16} className="text-primary opacity-70" />
                                  <span style={{ fontWeight: '500' }}>{sub.name}</span>
                                </div>
                              </td>
                              <td style={{ color: '#64748b' }}>{sub.code || '-'}</td>
                              <td style={{ textAlign: 'right', fontWeight: '600', color: '#0f172a' }}>{sub.credits || '-'}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="3" style={{ textAlign: 'center', color: '#64748b', padding: '1.5rem' }}>No subjects detailed.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Grading System Widget */}
        <div className="grading-widget">
          <div className="grading-header">
            <Award size={20} className="text-primary" />
            <h3>Universal Grading</h3>
          </div>
          <table className="grading-table">
            <thead>
              <tr>
                <th>Marks %</th>
                <th>Grade</th>
                <th>Point</th>
              </tr>
            </thead>
            <tbody>
              {gradePoints.map((gp, idx) => (
                <tr key={idx}>
                  <td>{gp.marks}</td>
                  <td className="font-bold text-primary">{gp.grade}</td>
                  <td>{gp.point}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Subjects;
