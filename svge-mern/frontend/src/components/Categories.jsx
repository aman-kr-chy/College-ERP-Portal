import React from 'react';
import { Link } from 'react-router-dom';
import './Categories.css';

const categories = [
  { name: 'Nursing', icon: '👩‍⚕️', path: '/nursing' },
  { name: 'Management', icon: '💼', path: '/management' },
  { name: 'Diploma Engineering', icon: '📜', path: '/diploma' },
  { name: 'Paramedical', icon: '🚑', path: '/paramedical' },
];

const Categories = () => {
  return (
    <section className="categories-section section-padding">
      <div className="container">
        <div className="section-header text-center" style={{ display: 'flex', justifyContent: 'center', width: '100%', textAlign: 'center' }}>
          <h2 className="section-title-large" style={{ textAlign: 'center', margin: '0 auto' }}>Our Courses</h2>
        </div>

        <div className="categories-grid">
          {categories.map((cat, index) => (
            <Link to={cat.path} key={index} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="category-card">
                <div className="category-icon">{cat.icon}</div>
                <h3 className="category-name">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;
