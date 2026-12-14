import React from 'react';
import './Marquee.css';

const universities = [
  { name: "Amity University", domain: "amity.edu" },
  { name: "Chandigarh University", domain: "cuchd.in" },
  { name: "DY Patil", domain: "dypatil.edu" },
  { name: "GLA University", domain: "gla.ac.in" },
  { name: "JAIN", domain: "jainuniversity.ac.in" },
  { name: "SRM Institute", domain: "srmist.edu.in" },
  { name: "VIT", domain: "vit.ac.in" },
  { name: "LPU", domain: "lpu.in" },
  { name: "BITS Pilani", domain: "bits-pilani.ac.in" },
  { name: "Symbiosis", domain: "siu.edu.in" },
  { name: "Manipal", domain: "manipal.edu" },
  { name: "Delhi University", domain: "du.ac.in" }
];

const Marquee = () => {
  return (
    <div className="marquee-container">
      <div className="marquee-fade-left"></div>
      <div className="marquee-content">
        <div className="marquee-track">
          {/* Double the list for seamless loop */}
          {[...universities, ...universities].map((uni, index) => (
            <div key={index} className="marquee-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img 
                src={`https://logo.clearbit.com/${uni.domain}`} 
                alt={uni.name} 
                className="uni-logo"
                onError={(e) => {
                  // Fallback to text avatar if logo is not found
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(uni.name)}&background=f8f9fa&color=0f172a&bold=true`;
                }}
              />
              <span style={{ fontWeight: '600', color: '#1e293b' }}>{uni.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="marquee-fade-right"></div>
    </div>
  );
};

export default Marquee;
