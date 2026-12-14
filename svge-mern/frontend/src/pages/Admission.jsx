import React, { useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import downloadUrl from '../api/downloadUrl';
import './Admission.css';

const Admission = () => {
  const [coursesList, setCoursesList] = useState([]);

  React.useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get('/courses/public');
        setCoursesList([...response.data.map(c => c.name), 'Other']);
      } catch (error) {
        console.error('Failed to fetch courses', error);
        setCoursesList(['B.Sc.Nursing', 'GNM', 'ANM', 'BBA', 'BCA', 'MBA', 'MCA', 'PGDM', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Computer Science Engineering - CSE', 'ECE', 'Information Technology', 'EEE', 'DMLT', 'BMLT', 'DOTA', 'BOTT', 'DPT', 'BPT', 'DRIT', 'BRIT', 'Other']);
      }
    };
    fetchCourses();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    otherCourse: '',
    qualification: '',
    address: '',
    city: '',
    state: '',
    gender: '',
    dob: '',
    hobby: '',
    bloodGroup: '',
    parentName: '',
    parentMobile: '',
    parentEmail: '',
    message: ''
  });
  const [fileData, setFileData] = useState({
    marksheet10th: null,
    marksheet12th: null,
    graduationMarksheet: null,
    aadharCard: null,
    photo: null,
    signature: null
  });
  const [loading, setLoading] = useState(false);
  const [submittedAppId, setSubmittedAppId] = useState(null);
  // Scoped, short-lived token returned by the backend so an applicant with no
  // account can download their own form — and nobody else's.
  const [downloadToken, setDownloadToken] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1 * 1024 * 1024) { // 1MB limit
        toast.error('File size must be less than 1MB. Please compress your file and try again.');
        e.target.value = ''; // clear the input
        return;
      }
      setFileData({ ...fileData, [e.target.name]: file });
    }
  };

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'phone' || name === 'parentMobile') {
      value = value.replace(/\D/g, ''); // Remove non-digit characters
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.phone || !formData.email || !formData.course || !formData.qualification || !formData.address || !formData.city || !formData.state || !formData.parentName || !formData.parentMobile || !fileData.marksheet10th || !fileData.marksheet12th || !fileData.photo || !fileData.signature) {
      return toast.error('Please fill all required fields and upload compulsory documents');
    }

    if (formData.course === 'Other' && !formData.otherCourse) {
      return toast.error('Please specify the other course');
    }
    
    if (formData.phone.length !== 10) {
      return toast.error('Phone number must be 10 digits');
    }

    try {
      setLoading(true);
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'course' && formData.course === 'Other') {
          submitData.append(key, formData.otherCourse);
        } else {
          submitData.append(key, formData[key]);
        }
      });
      
      Object.keys(fileData).forEach(key => {
        if (fileData[key]) {
          submitData.append(key, fileData[key]);
        }
      });

      const response = await api.post('/applications', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Application submitted! We will contact you soon.');
      setSubmittedAppId(response.data._id);
      setDownloadToken(response.data.downloadToken);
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
      
      <div className="admission-page section-padding">
        <div className="container admission-container">
          <div className="admission-card fade-in">
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <img src="/logo.jpg" alt="BIHMS Logo" style={{ maxWidth: '150px', height: 'auto', borderRadius: '50%' }} loading="lazy" />
            </div>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>Admission Form</h2>
            <p className="text-center" style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
              Take the first step towards your dream career. Fill out the form below.
            </p>

            {submittedAppId ? (
              <div className="text-center" style={{ padding: '3rem 0' }}>
                <h3 style={{ color: '#10b981', marginBottom: '1rem', fontSize: '1.5rem' }}>Application Submitted Successfully!</h3>
                <p style={{ marginBottom: '2rem', color: 'var(--text-dark)' }}>Thank you for applying to BIHMS. You can download a copy of your application form below.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a href={downloadUrl(`/applications/${submittedAppId}/download`, downloadToken)} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-md)', textDecoration: 'none', fontWeight: '500' }}>
                    Download Application Form
                  </a>
                  <button onClick={() => {
                    setSubmittedAppId(null);
                    setDownloadToken(null);
                    setFormData({
                      name: '', phone: '', email: '', course: '', otherCourse: '', qualification: '', address: '', city: '', state: '', gender: '', dob: '', hobby: '', bloodGroup: '', parentName: '', parentMobile: '', parentEmail: '', message: ''
                    });
                    setFileData({ marksheet10th: null, marksheet12th: null, graduationMarksheet: null, aadharCard: null, photo: null, signature: null });
                  }} style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--bg-slate)', color: 'var(--text-dark)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', cursor: 'pointer', fontWeight: '500' }}>
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleSubmit} className="admission-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label>Phone Number *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required maxLength="10" placeholder="10 digit mobile number" />
              </div>
              
              <div className="form-group">
                <label>Email Address *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label>Course Interested *</label>
                <select name="course" value={formData.course} onChange={handleChange} required>
                  <option value="">Select a course</option>
                  {coursesList.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              
              {formData.course === 'Other' && (
                <div className="form-group">
                  <label>Please specify course *</label>
                  <input type="text" name="otherCourse" value={formData.otherCourse} onChange={handleChange} required />
                </div>
              )}

              <div className="form-group">
                <label>Highest Qualification *</label>
                <select name="qualification" value={formData.qualification} onChange={handleChange} required>
                  <option value="">Select qualification</option>
                  <option value="10th">10th</option>
                  <option value="12th">12th</option>
                  <option value="Graduation">Graduation</option>
                  <option value="Post Graduation">Post Graduation</option>
                </select>
              </div>
              
              <div className="form-group full-width">
                <label>Full Address *</label>
                <textarea name="address" value={formData.address} onChange={handleChange} rows="2" required></textarea>
              </div>

              <div className="form-group">
                <label>City *</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label>State *</label>
                <input type="text" name="state" value={formData.state} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Date of Birth</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}>
                  <option value="">Select Blood Group</option>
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

              <div className="form-group">
                <label>Hobby</label>
                <input type="text" name="hobby" value={formData.hobby} onChange={handleChange} placeholder="e.g. Reading, Sports" />
              </div>

              <div className="form-group full-width">
                <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '0.5rem', marginTop: '1rem' }}>Document Uploads</h3>
                <p style={{ fontSize: '0.875rem', color: '#ef4444', marginBottom: '0.5rem', fontWeight: '500' }}>⚠️ Important: Each file must be less than 1MB in size.</p>
              </div>

              <div className="form-group">
                <label>10th Marksheet *</label>
                <input type="file" name="marksheet10th" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" required />
              </div>

              <div className="form-group">
                <label>12th Marksheet *</label>
                <input type="file" name="marksheet12th" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" required />
              </div>

              <div className="form-group">
                <label>Graduation Marksheet (Optional)</label>
                <input type="file" name="graduationMarksheet" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />
              </div>

              <div className="form-group">
                <label>Aadhar Card</label>
                <input type="file" name="aadharCard" onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" />
              </div>

              <div className="form-group">
                <label>Passport Size Photo *</label>
                <input type="file" name="photo" onChange={handleFileChange} accept=".jpg,.jpeg,.png" required />
              </div>

              <div className="form-group">
                <label>Student Signature *</label>
                <input type="file" name="signature" onChange={handleFileChange} accept=".jpg,.jpeg,.png" required />
              </div>
              
              <div className="form-group full-width">
                <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '0.5rem', marginTop: '1rem' }}>Parent/Guardian Details</h3>
              </div>

              <div className="form-group">
                <label>Parent Name *</label>
                <input type="text" name="parentName" value={formData.parentName} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Parent Mobile No *</label>
                <input type="tel" name="parentMobile" value={formData.parentMobile} onChange={handleChange} required maxLength="10" placeholder="10 digit mobile number" />
              </div>

              <div className="form-group">
                <label>Parent Email Address (Optional)</label>
                <input type="email" name="parentEmail" value={formData.parentEmail} onChange={handleChange} />
              </div>
              
              <div className="form-group full-width">
                <label>Message (Optional)</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows="4"></textarea>
              </div>
              
              <div className="form-submit full-width">
                <button type="submit" className="btn btn-primary full-width" disabled={loading} style={{ padding: '1rem', fontSize: '1.1rem' }}>
                  {loading ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
            )}
          </div>
          <div className="admission-welcome-text fade-in-right">
            <h2>Welcome to<br /><span>Bihar Institute of Health & Management Studies</span></h2>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Admission;
