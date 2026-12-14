import React, { useState, useEffect } from 'react';
import { X, User, Phone, Mail, Hash, Building2, Briefcase, Calendar, Camera, Upload, Activity } from 'lucide-react';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const AddStaffModal = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    staffId: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    course: '',
    otherCourse: '',
    joiningDate: '',
    dob: '',
    bloodGroup: '',
    aadhaarNo: '',
    status: 'active'
  });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateStaffId = () => {
    const randomID = Math.floor(Math.random() * 90000 + 10000).toString();
    return `STF-${randomID}`;
  };

  useEffect(() => {
    if (isOpen && !formData.staffId) {
      setFormData(prev => ({
        ...prev,
        staffId: generateStaffId()
      }));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'course' && formData.course === 'Other') {
          data.append('course', formData.otherCourse);
        } else if (key !== 'otherCourse') {
          data.append(key, formData[key]);
        }
      });
      if (photo) {
        data.append('photo', photo);
      }

      await api.post('/staff', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Management added successfully');
      setFormData({
        staffId: '',
        name: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        course: '',
        otherCourse: '',
        joiningDate: '',
        dob: '',
        bloodGroup: '',
        aadhaarNo: ''
      });
      setPhoto(null);
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add management');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '1rem', width: '100%', maxWidth: '32rem', maxHeight: '90vh', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 10 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a' }}>Add New Management</h2>
          <button onClick={onClose} style={{ color: '#64748b', background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.25rem' }}>
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
            {/* Staff ID */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Management ID <span style={{color: '#ef4444'}}>*</span></label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <Hash size={18} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '0.625rem' }} />
                  <input 
                    type="text" 
                    name="staffId"
                    value={formData.staffId}
                    onChange={handleChange}
                    placeholder="e.g. STF-12345"
                    required
                    style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                  />
                </div>
                <button 
                  type="button" 
                  onClick={() => setFormData(prev => ({ ...prev, staffId: generateStaffId() }))}
                  style={{ padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#475569', fontWeight: '500', cursor: 'pointer', whiteSpace: 'nowrap' }}
                >
                  Generate
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Full Name <span style={{color: '#ef4444'}}>*</span></label>
              <div style={{ position: 'relative' }}>
                <User size={18} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '0.625rem' }} />
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Email Address <span style={{color: '#ef4444'}}>*</span></label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '0.625rem' }} />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Phone Number <span style={{color: '#ef4444'}}>*</span></label>
              <div style={{ position: 'relative' }}>
                <Phone size={18} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '0.625rem' }} />
                <input 
                  type="text" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  maxLength="10"
                  minLength="10"
                  pattern="[0-9]{10}"
                  title="Phone number must be exactly 10 digits"
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>
            </div>

            {/* Designation */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Designation</label>
              <div style={{ position: 'relative' }}>
                <Briefcase size={18} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '0.625rem' }} />
                <input 
                  type="text" 
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="e.g. Professor, Assistant"
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>
            </div>

            {/* Course */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Which course teaching <span style={{color: '#ef4444'}}>*</span></label>
              <div style={{ position: 'relative' }}>
                <select
                  name="course"
                  required
                  value={formData.course}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', backgroundColor: 'white' }}
                >
                  <option value="">Select a course</option>
                  <option value="B.Sc.Nursing">B.Sc.Nursing</option>
                  <option value="GNM">GNM</option>
                  <option value="ANM">ANM</option>
                  <option value="BBA">BBA</option><option value="BCA">BCA</option><option value="MCA">MCA</option><option value="PGDM">PGDM</option>
                  
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Computer Science Engineering - CSE">Computer Science Engineering - CSE</option>
                  <option value="ECE">ECE</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="EEE">EEE</option>
                  <option value="DMLT">DMLT</option>
                  <option value="BMLT">BMLT</option>
                  <option value="DOTA">DOTA</option>
                  <option value="BOTT">BOTT</option>
                  <option value="DPT">DPT</option>
                  <option value="BPT">BPT</option>
                  <option value="DRIT">DRIT</option>
                  <option value="BRIT">BRIT</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {formData.course === 'Other' && (
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Mention Course Name <span style={{color: '#ef4444'}}>*</span></label>
                <input 
                  type="text" 
                  name="otherCourse"
                  value={formData.otherCourse}
                  onChange={handleChange}
                  placeholder="Enter course name"
                  required
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>
            )}

            {/* Blood Group */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Blood Group</label>
              <div style={{ position: 'relative' }}>
                <Activity size={18} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '0.625rem' }} />
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', backgroundColor: 'white', appearance: 'none' }}
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
            </div>

            {/* Aadhaar Card No */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Aadhaar Card No</label>
              <div style={{ position: 'relative' }}>
                <Hash size={18} color="#94a3b8" style={{ position: 'absolute', left: '0.75rem', top: '0.625rem' }} />
                <input 
                  type="text" 
                  name="aadhaarNo"
                  value={formData.aadhaarNo}
                  onChange={handleChange}
                  placeholder="Enter 12-digit Aadhaar No"
                  maxLength="12"
                  pattern="[0-9]{12}"
                  title="Aadhaar number must be exactly 12 digits"
                  style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              {/* DOB */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Date of Birth <span style={{color: '#ef4444'}}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="date"
                    name="dob"
                    required
                    value={formData.dob}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '0.625rem 1rem 0.625rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                  />
                </div>
              </div>
              
              {/* Joining Date */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Joining Date <span style={{color: '#ef4444'}}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="date"
                    name="joiningDate"
                    required
                    value={formData.joiningDate}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '0.625rem 1rem 0.625rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = '#2563eb'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                  />
                </div>
              </div>
            </div>

            {/* Photo Upload */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#475569', marginBottom: '0.5rem' }}>Management Photo</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '4rem', height: '4rem', borderRadius: '9999px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0, border: '1px dashed #cbd5e1' }}>
                  {photo ? (
                    <img src={URL.createObjectURL(photo)} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <Camera size={24} color="#94a3b8" />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '0.5rem', cursor: 'pointer', color: '#475569', fontWeight: '500', fontSize: '0.875rem', transition: 'all 0.2s' }}>
                    <Upload size={16} />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
                  </label>
                  <div style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#94a3b8' }}>JPG, PNG or GIF (Max 2MB)</div>
                </div>
              </div>
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
            <button 
              type="button" 
              onClick={onClose}
              style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#475569', fontWeight: '500', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: 'none', backgroundColor: '#0891b2', color: 'white', fontWeight: '500', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Adding...' : 'Add Management'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStaffModal;
