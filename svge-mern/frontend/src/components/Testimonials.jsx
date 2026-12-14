import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonialsData = [
  { id: 1, name: 'Ravi Kumar', course: 'Management', text: 'BIHMS guided me to get admission in a top management college. Their counseling is the best!', color: '#3b82f6' },
  { id: 2, name: 'Priya Sharma', course: 'Paramedical', text: 'I am so grateful to BIHMS for helping me secure a seat in paramedical. Very supportive team.', color: '#ec4899' },
  { id: 3, name: 'Amit Singh', course: 'Nursing', text: 'Thanks to BIHMS, I am now pursuing my Nursing degree from a reputed university. Highly recommended!', color: '#10b981' },
  { id: 4, name: 'Neha Gupta', course: 'Paramedical', text: 'The entire admission process for my paramedical course was so smooth because of BIHMS. They are truly experts.', color: '#8b5cf6' }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        <h2 className="section-title">What Our Students Say</h2>
        <div className="testimonials-grid">
          {testimonialsData.map(testi => (
            <div key={testi.id} className="testi-card fade-in">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className="testi-text">"{testi.text}"</p>
              <div className="testi-user">
                <div className="testi-avatar" style={{ backgroundColor: testi.color }}>
                  {testi.name.charAt(0)}
                </div>
                <div className="testi-info">
                  <h4>{testi.name}</h4>
                  <span>{testi.course}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
