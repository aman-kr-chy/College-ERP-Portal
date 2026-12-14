import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Courses.css';

const coursesData = [
  { id: 1, name: 'GNM', img: 'https://images.unsplash.com/photo-1536064479547-7ee40b74b807?auto=format&fit=crop&w=600&q=80', desc: 'General Nursing and Midwifery program.' },
  { id: 2, name: 'B.Sc Nursing', img: 'https://images.unsplash.com/photo-1659353889416-fab1265eaa7f?auto=format&fit=crop&w=600&q=80', desc: 'Bachelor degree in nursing.' },
  { id: 6, name: 'MBA / BBA', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80', desc: 'Management & Business Admin.' },
  { id: 7, name: 'Diploma', img: 'https://i.pinimg.com/736x/bb/75/da/bb75da90368a69e87b406be09e46dc3e.jpg', desc: 'Diploma in various specializations.' }
];

const Courses = () => {
  return (
    <section className="courses-section section-padding">
      <div className="container">
        <h2 className="section-title">Popular Courses</h2>
        <div className="courses-grid">
          {coursesData.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-img-wrapper">
                <img src={course.img} alt={course.name} />
              </div>
              <div className="course-content">
                <h3 className="course-name">{course.name}</h3>
                <p className="course-desc">{course.desc}</p>
                <Link to="/admission" className="course-link">
                  Apply Now <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
