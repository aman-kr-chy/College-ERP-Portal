import React, { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { MapPin, Phone, Mail } from 'lucide-react';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'phone') {
      value = value.replace(/\D/g, ''); // Remove non-digits
      if (value.length > 10) value = value.slice(0, 10);
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.subject || !formData.message) {
      return toast.error('Please fill all required fields');
    }
    
    try {
      setLoading(true);
      await api.post('/contacts', formData);
      toast.success('Message sent successfully!');
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TopBar />
      <LogoHeader />
      <Navbar />

      <div className="contact-page section-padding">
        <div className="container">
          <div className="contact-grid">
            {/* Left: Contact Form */}
            <div className="contact-form-container fade-in">
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>Get In Touch</h2>
              <p className="text-muted" style={{ marginBottom: '2rem' }}>We would love to hear from you. Drop us a message.</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    pattern="[0-9]{10}"
                    maxLength="10"
                    title="Please enter a valid 10-digit phone number"
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
                </div>
                <div className="form-group full-width">
                  <label>Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required></textarea>
                </div>
                <div className="form-submit full-width">
                  <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>

            {/* Right: Contact Info */}
            <div className="contact-info-container fade-in">
              <div className="info-card">
                <h3>Contact Information</h3>
                <div className="info-item">
                  <div className="info-icon"><MapPin size={24} /></div>
                  <div>
                    <h4>Our Address</h4>
                    <p>Ankopur Yakubpur Maharajganj laheriasarai Darbhanga 846001</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><Phone size={24} /></div>
                  <div>
                    <h4>Phone Number</h4>
                    <p>+91 75319 60128, +91 9341960128</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><Mail size={24} /></div>
                  <div>
                    <h4>Email Address</h4>
                    <p>bihmsdarbhanga@gmail.com</p>
                  </div>
                </div>

                <div className="contact-map">
                  <iframe 
                    src="https://maps.google.com/maps?q=BIHAR+INSTITUE+OF+HEALTH+%26+MANAGEMENT+STUDIES,+Ankopur+Yakubpur+Maharajganj,+laheriasarai,+Darbhanga,+846001&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%" 
                    height="200" 
                    style={{ border: 0, borderRadius: '8px' }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps - BIHMS Location">
                  </iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
