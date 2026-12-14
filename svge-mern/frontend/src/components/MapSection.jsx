import React from 'react';
import './MapSection.css';

const MapSection = () => {
  return (
    <div className="map-section section-padding">
      <div className="container">
        <div className="section-header text-center fade-in">
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>Find Us on Google Maps</h2>
          <p className="text-muted" style={{ marginBottom: '2rem' }}>
            Visit BIHAR INSTITUTE OF HEALTH & MANAGEMENT STUDIES campus for more details and the admission process.
          </p>
        </div>
        <div className="map-container fade-in">
          <iframe
            src="https://maps.google.com/maps?q=BIHAR+INSTITUE+OF+HEALTH+%26+MANAGEMENT+STUDIES,+Ankopur+Yakubpur+Maharajganj,+laheriasarai,+Darbhanga,+846001&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: '12px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps - BIHMS Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default MapSection;
