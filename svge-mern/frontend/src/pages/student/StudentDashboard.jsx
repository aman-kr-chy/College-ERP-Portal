import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Download, User, BookOpen, Droplet, Calendar, Phone, MapPin, IndianRupee } from 'lucide-react';
import './StudentDashboard.css';
import downloadUrl from '../../api/downloadUrl';

const StudentDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get('/students/me');
      setProfile(data);
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const downloadIdCard = () => {
    if (profile) {
      window.open(downloadUrl(`/students/${profile._id}/idcard`), '_blank');
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading Profile...</div>;
  if (!profile) return <div className="p-8 text-center text-red-500">No profile data found. Please contact admin.</div>;

  return (
    <div className="student-dashboard-container">
      
      {/* Top Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h1>Welcome back, {profile.name}!</h1>
          <p>View your profile details and download your official college ID card.</p>
        </div>
        
        <button className="btn-download-id" onClick={downloadIdCard}>
          <Download size={22} strokeWidth={2.5} />
          <span>Download ID Card</span>
        </button>
      </div>

      {/* Student Profile Section */}
      <section className="dashboard-section">
        <div className="section-header profile-header">
          <h2 className="section-title profile-title">
            <User size={24} color="#0284c7" strokeWidth={2.5} />
            My Student Profile
          </h2>
          <span className="badge badge-blue">
            ID: {profile.studentId}
          </span>
        </div>
        
        <div className="section-content">
          <div className="profile-grid-container">
            {/* Profile Picture */}
            <div className="profile-picture-wrapper">
              {profile.photo ? (
                <img 
                  src={profile.photo.startsWith('http') ? profile.photo : `${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '')}${profile.photo}`}
                  alt="Profile" 
                  className="profile-picture"
                />
              ) : (
                <div className="profile-picture-placeholder">
                  <User size={64} strokeWidth={1.5} />
                </div>
              )}
            </div>

            {/* Profile Details Grid */}
            <div className="profile-details-grid">
              
              <div className="detail-item">
                <p className="detail-label"><BookOpen size={16}/> Course</p>
                <p className="detail-value">{profile.course}</p>
              </div>

              <div className="detail-item">
                <p className="detail-label"><Calendar size={16}/> Date of Birth</p>
                <p className="detail-value">{profile.dob ? new Date(profile.dob).toLocaleDateString() : 'N/A'}</p>
              </div>

              <div className="detail-item">
                <p className="detail-label"><Phone size={16}/> Phone Number</p>
                <p className="detail-value">{profile.phone}</p>
              </div>

              <div className="detail-item">
                <p className="detail-label"><Droplet size={16}/> Blood Group</p>
                <p className="detail-value">{profile.bloodGroup || 'N/A'}</p>
              </div>

              <div className="detail-item">
                <p className="detail-label"><User size={16}/> Gender</p>
                <p className="detail-value">{profile.gender || 'N/A'}</p>
              </div>

              <div className="detail-item">
                <p className="detail-label"><BookOpen size={16}/> Hobby</p>
                <p className="detail-value">{profile.hobby || 'N/A'}</p>
              </div>

              <div className="detail-item detail-full-width">
                <p className="detail-label"><MapPin size={16}/> Address</p>
                <p className="detail-value">{profile.address || 'N/A'}</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Fee Overview Section */}
      <section className="dashboard-section">
        <div className="section-header fee-header">
          <h2 className="section-title fee-title">
            <IndianRupee size={24} color="#16a34a" strokeWidth={2.5} />
            Fee Overview
          </h2>
          {profile.paidFees > 0 && (
            <button
              className="btn-receipt"
              onClick={() => window.open(downloadUrl(`/students/${profile._id}/feereceipt`), '_blank')}
            >
              <Download size={18} strokeWidth={2.5} />
              <span>Download Receipt</span>
            </button>
          )}
        </div>
        
        <div className="section-content">
          <div className="fee-grid">
            
            <div className="fee-card fee-card-neutral">
              <p className="fee-label">Total Course Fees</p>
              <p className="fee-amount">₹{(profile.totalFees || 0).toLocaleString()}</p>
            </div>
            
            <div className="fee-card fee-card-success">
              <p className="fee-label">Total Paid Fees</p>
              <p className="fee-amount">₹{(profile.paidFees || 0).toLocaleString()}</p>
            </div>

            {((profile.totalFees || 0) - (profile.paidFees || 0)) > 0 ? (
              <div className="fee-card fee-card-danger">
                <p className="fee-label">Balance Due</p>
                <p className="fee-amount">
                  ₹{Math.max(0, (profile.totalFees || 0) - (profile.paidFees || 0)).toLocaleString()}
                </p>
              </div>
            ) : (
              <div className="fee-card fee-card-neutral">
                <p className="fee-label">Balance Due</p>
                <p className="fee-amount">₹0</p>
              </div>
            )}
            
          </div>
        </div>
      </section>

    </div>
  );
};

export default StudentDashboard;
