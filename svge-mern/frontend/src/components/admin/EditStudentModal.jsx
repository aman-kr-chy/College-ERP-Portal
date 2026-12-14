import React, { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import '../../pages/admin/Admin.css'; 

const EditStudentModal = ({ isOpen, onClose, onSuccess, student }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    studentId: '',
    course: '',
    otherCourse: '',
    semester: '',
    department: '',
    bloodGroup: '',
    dob: '',
    gender: '',
    aadhaarNo: '',
    hobby: '',
    address: '',
    status: 'active',
    fatherName: '',
    fatherMobile: '',
    studyCentre: ''
  });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [marksheetYear, setMarksheetYear] = useState('year1');
  const [marksheetFile, setMarksheetFile] = useState(null);
  const [uploadingMarksheet, setUploadingMarksheet] = useState(false);

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        email: student.email || '',
        phone: student.phone || '',
        studentId: student.studentId || '',
        course: [
          'B.Sc.Nursing', 'GNM', 'ANM', 'BBA', 'BCA', 'MBA', 'MCA', 'PGDM', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Computer Science Engineering - CSE', 'ECE', 'Information Technology', 'EEE', 'DMLT', 'BMLT', 'DOTA',
          'BOTT', 'DPT', 'BPT', 'DRIT', 'BRIT'
        ].includes(student.course) ? student.course : (student.course ? 'Other' : ''),
        otherCourse: [
          'B.Sc.Nursing', 'GNM', 'ANM', 'BBA', 'BCA', 'MBA', 'MCA', 'PGDM', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Computer Science Engineering - CSE', 'ECE', 'Information Technology', 'EEE', 'DMLT', 'BMLT', 'DOTA',
          'BOTT', 'DPT', 'BPT', 'DRIT', 'BRIT'
        ].includes(student.course) ? '' : (student.course || ''),
        semester: student.semester || '',
        department: student.department || '',
        bloodGroup: student.bloodGroup || '',
        dob: student.dob ? new Date(student.dob).toISOString().split('T')[0] : '',
        gender: student.gender || '',
        aadhaarNo: student.aadhaarNo || '',
        hobby: student.hobby || '',
        address: student.address || '',
        status: student.status || 'active',
        fatherName: student.fatherName || '',
        fatherMobile: student.fatherMobile || '',
        studyCentre: student.studyCentre || 'Bihar Institute of Health & Management Studies Ankopur Yakubpur Maharajganj laheriasarai Darbhanga 846001'
      });
    }
  }, [student]);

  if (!isOpen || !student) return null;

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'phone' || name === 'fatherMobile') {
      value = value.replace(/\D/g, '').slice(0, 10);
    }
    setFormData({ ...formData, [name]: value });
  };

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (formData.course === 'Other' && !formData.otherCourse) {
        toast.error('Please specify the other course');
        setLoading(false);
        return;
      }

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

      await api.put(`/students/${student._id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success('Student updated successfully!');
      onSuccess(); 
      onClose(); 
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update student');
    } finally {
      setLoading(false);
    }
  };

  const handleMarksheetUpload = async (e) => {
    e.preventDefault();
    if (!marksheetFile) {
      toast.error('Please select a marksheet file first');
      return;
    }
    
    setUploadingMarksheet(true);
    try {
      const data = new FormData();
      data.append('marksheet', marksheetFile);
      data.append('year', marksheetYear);
      
      await api.post(`/students/${student._id}/marksheets`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      toast.success('Marksheet uploaded successfully!');
      setMarksheetFile(null);
      // document.getElementById('marksheetInput').value = ''; // Reset input
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload marksheet');
    } finally {
      setUploadingMarksheet(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', overflowY: 'auto' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', width: '100%', maxWidth: '48rem', margin: '2rem auto', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 10 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>Edit Student ({student.studentId})</h2>
          <button onClick={onClose} style={{ color: '#64748b', padding: '0.5rem', borderRadius: '0.5rem', border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Personal Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontWeight: '600', color: '#334155', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', margin: 0 }}>Personal Details</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Full Name *</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Email Address *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Phone Number *</label>
                  <input type="text" name="phone" required maxLength="10" pattern="\d{10}" title="Please enter exactly 10 digits" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Father's Name</label>
                  <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Father's Mobile No.</label>
                  <input type="text" name="fatherMobile" maxLength="10" pattern="\d{10}" title="Please enter exactly 10 digits" value={formData.fatherMobile} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Date of Birth</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Blood Group</label>
                  <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                    <option value="">Select</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Hobby</label>
                  <input type="text" name="hobby" value={formData.hobby} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} placeholder="e.g. Reading, Sports" />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Address</label>
                <textarea name="address" rows="2" value={formData.address} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}></textarea>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Aadhaar Card No</label>
                <input 
                  type="text" 
                  name="aadhaarNo" 
                  value={formData.aadhaarNo} 
                  onChange={handleChange} 
                  placeholder="Enter 12-digit Aadhaar No"
                  maxLength="12"
                  pattern="[0-9]{12}"
                  title="Aadhaar number must be exactly 12 digits"
                  style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} 
                />
              </div>
            </div>

            {/* Academic Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontWeight: '600', color: '#334155', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', margin: 0 }}>Academic Details</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Student ID *</label>
                <input type="text" name="studentId" required value={formData.studentId} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Course *</label>
                <select name="course" required value={formData.course} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                  <option value="">Select a course</option>
                  {[
                    'B.Sc.Nursing', 'GNM', 'ANM', 'BBA', 'BCA', 'MBA', 'MCA', 'PGDM', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Computer Science Engineering - CSE', 'ECE', 'Information Technology', 'EEE', 'DMLT', 'BMLT', 'DOTA',
                    'BOTT', 'DPT', 'BPT', 'DRIT', 'BRIT', 'Other'
                  ].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {formData.course === 'Other' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Please specify course *</label>
                  <input type="text" name="otherCourse" required value={formData.otherCourse} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Session *</label>
                  <select name="session" required value={formData.session} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                    <option value="">Select a session</option>
                    <option value="2026-2027">2026-2027</option>
                    <option value="2025-2026">2025-2026</option>
                    <option value="2024-2025">2024-2025</option>
                    <option value="2023-2024">2023-2024</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Semester</label>
                  <select name="semester" required value={formData.semester} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                      <option value="">Select</option>
                      {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Study Centre Address</label>
                <input type="text" name="studyCentre" value={formData.studyCentre} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Status</label>
                <select name="status" value={formData.status} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Update Photo (Optional)</label>
                <label style={{ 
                  marginTop: '0.25rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  padding: '0.5rem 0.75rem', 
                  border: '1px solid #cbd5e1', 
                  borderRadius: '0.5rem', 
                  cursor: 'pointer',
                  backgroundColor: '#f8fafc',
                  color: '#475569',
                  fontSize: '0.875rem'
                }}>
                  <Upload size={16} />
                  <span>{photo ? photo.name : 'Choose a file...'}</span>
                  <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
                </label>
              </div>

            </div>
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
            <button type="button" onClick={onClose} style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', color: '#334155', backgroundColor: 'transparent', fontWeight: '500', cursor: 'pointer' }}>
              Cancel
            </button>
            <button type="submit" disabled={loading} style={{ padding: '0.625rem 1.25rem', borderRadius: '0.5rem', border: 'none', backgroundColor: '#0891b2', color: 'white', fontWeight: '500', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>

        {/* Marksheet Upload Section */}
        <div style={{ padding: '1.5rem', borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc', borderBottomLeftRadius: '0.75rem', borderBottomRightRadius: '0.75rem' }}>
          <h3 style={{ fontWeight: '600', color: '#334155', marginBottom: '1rem', marginTop: 0 }}>Upload Marksheet</h3>
          <form onSubmit={handleMarksheetUpload} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', minWidth: '150px' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Select Year</label>
              <select value={marksheetYear} onChange={(e) => setMarksheetYear(e.target.value)} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                <option value="year1">Year 1 (First Year)</option>
                <option value="year2">Year 2 (Second Year)</option>
                <option value="year3">Year 3 (Third Year)</option>
                <option value="year4">Year 4 (Fourth Year)</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1, minWidth: '200px' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>Marksheet File (Image)</label>
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => setMarksheetFile(e.target.files[0])} 
                style={{ width: '100%', padding: '0.4rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none', backgroundColor: 'white' }} 
              />
            </div>
            <button 
              type="submit" 
              disabled={uploadingMarksheet || !marksheetFile} 
              style={{ padding: '0.55rem 1.25rem', borderRadius: '0.5rem', border: 'none', backgroundColor: '#10b981', color: 'white', fontWeight: '500', cursor: (uploadingMarksheet || !marksheetFile) ? 'not-allowed' : 'pointer', opacity: (uploadingMarksheet || !marksheetFile) ? 0.7 : 1, height: '42px' }}
            >
              {uploadingMarksheet ? 'Uploading...' : 'Upload Marksheet'}
            </button>
          </form>
          
          {student.marksheets && (
            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {['year1', 'year2', 'year3', 'year4'].map(year => (
                student.marksheets[year] && (
                  <div key={year} style={{ padding: '0.5rem 1rem', backgroundColor: '#dcfce7', color: '#15803d', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ textTransform: 'capitalize' }}>{year.replace('year', 'Year ')} uploaded</span>
                  </div>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditStudentModal;
