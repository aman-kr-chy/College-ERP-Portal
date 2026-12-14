import React from 'react';
import { Link } from 'react-router-dom';
import './LogoHeader.css';

const LogoHeader = () => {
  return (
    <div className="logo-header">
      <div className="logo-header-container">
        <Link to="/" className="logo">
          <img src="/logo.jpg" alt="BIHMS Logo" className="logo-img" style={{ borderRadius: '50%' }} />
          <div className="logo-text-container">
            <h1>BIHAR INSTITUTE OF HEALTH & MANAGEMENT STUDIES</h1>
            <p className="logo-subtitle">— A Unit of Ecoglow Education Foundation —</p>
          </div>
        </Link>
        
        <div className="logo-header-center desktop-only">
        </div>

        <div className="logo-header-right">
          <div className="registration-info">
            Reg No :- 079511 &nbsp;&nbsp;|&nbsp;&nbsp; CIN:- U85500BR2025NPL079511
          </div>
          <Link to="/contact-us" className="btn-primary pill-btn">
            Get Free Counseling
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LogoHeader;
