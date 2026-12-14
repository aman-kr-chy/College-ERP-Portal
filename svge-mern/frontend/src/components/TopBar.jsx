import React from 'react';
import { Phone, Mail, MapPin, Users, Award } from 'lucide-react';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="container topbar-container">
        <div className="topbar-left">
          <div className="topbar-item">
            <Phone size={16} />
            <a href="tel:+917531960128" style={{ color: 'inherit', textDecoration: 'none' }}>+91 75319 60128</a>
          </div>
          <div className="topbar-item">
            <Phone size={16} />
            <a href="tel:+919341960128" style={{ color: 'inherit', textDecoration: 'none' }}>+91 9341960128</a>
          </div>
          <div className="topbar-item">
            <Mail size={16} />
            <a href="mailto:bihmsdarbhanga@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>bihmsdarbhanga@gmail.com</a>
          </div>
          <div className="topbar-item desktop-only">
            <MapPin size={16} />
            <span>Ankopur Yakubpur Maharajganj laheriasarai Darbhanga 846001</span>
          </div>
        </div>
        <div className="topbar-right">
          <div className="topbar-item">
            <Users size={16} />
            <span>10K+ Students</span>
          </div>
          <div className="topbar-item">
            <Award size={16} />
            <span>5+ Years</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
