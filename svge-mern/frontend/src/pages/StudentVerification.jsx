import React, { useState } from 'react';
import { Search, CheckCircle, User, BookOpen, Hash, ShieldCheck, XCircle } from 'lucide-react';
import api from '../api/axios';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const StudentVerification = () => {
  const [session, setSession] = useState('2026-2027');
  const [enrollmentNo, setEnrollmentNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [studentData, setStudentData] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!enrollmentNo.trim()) return;

    setLoading(true);
    setError(null);
    setStudentData(null);

    try {
      const response = await api.get(`/students/verify/${enrollmentNo}?session=${session}`);
      setStudentData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Please check the Enrollment No. and try again.');
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '');
    return `${baseUrl}${path}`;
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar />
      <LogoHeader />
      <Navbar />
      
      <main style={{ flex: 1, padding: '4rem 1rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <h1 style={{ color: '#7f1d1d', fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Student Verification
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '3rem' }}>
            Verify enrollment status and academic credentials via official registry.
          </p>

          <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', textAlign: 'left' }}>
            <form onSubmit={handleVerify}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginBottom: '2rem' }}>
                
                {/* Session Field */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Session
                  </label>
                  <select 
                    value={session} 
                    onChange={(e) => setSession(e.target.value)}
                    style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', border: '1px solid #cbd5e1', color: '#1e293b', fontSize: '1rem', outline: 'none', appearance: 'none', backgroundColor: '#fff', cursor: 'pointer' }}
                  >
                    <option value="2026-2027">2026-2027</option>
                    <option value="2025-2026">2025-2026</option>
                    <option value="2024-2025">2024-2025</option>
                    <option value="2023-2024">2023-2024</option>
                  </select>
                </div>

                {/* Enrollment Number Field */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Enrollment No.
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Search size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                    <input 
                      type="text" 
                      placeholder="e.g. 26493494394" 
                      value={enrollmentNo}
                      onChange={(e) => setEnrollmentNo(e.target.value)}
                      style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', color: '#1e293b', fontSize: '1rem', outline: 'none' }}
                      required
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                style={{ width: '100%', backgroundColor: '#17114b', color: 'white', padding: '1rem', borderRadius: '8px', border: 'none', fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '1px', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'VERIFYING...' : 'VERIFY'} {loading ? null : <CheckCircle size={18} />}
              </button>
            </form>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{ backgroundColor: '#fee2e2', border: '1px solid #f87171', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <XCircle size={20} /> {error}
            </div>
          )}

          {/* Verification Result Card */}
          {studentData && (
            <div style={{ backgroundColor: '#ffffff', border: '2px solid #22c55e', borderRadius: '12px', padding: '2rem', marginTop: '3rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', textAlign: 'left', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', backgroundColor: '#22c55e' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0, color: '#15803d', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={24} /> Official Record Verified
                </h3>
                <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                  {studentData.status}
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flexShrink: 0 }}>
                  {studentData.photo ? (
                    <img src={getImageUrl(studentData.photo)} alt={studentData.name} style={{ width: '120px', height: '150px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  ) : (
                    <div style={{ width: '120px', height: '150px', backgroundColor: '#f1f5f9', borderRadius: '8px', border: '2px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                      <User size={48} />
                    </div>
                  )}
                </div>
                
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <User size={14} /> Student Name
                    </p>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a' }}>{studentData.name}</p>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Hash size={14} /> Enrollment No.
                    </p>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a' }}>{studentData.studentId}</p>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <BookOpen size={14} /> Course
                    </p>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a' }}>{studentData.course}</p>
                  </div>
                </div>
              </div>

              {/* Additional Details Grid */}
              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #f1f5f9' }}>
                <h4 style={{ color: '#0f172a', fontSize: '1.1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={18} color="#0891b2" /> Detailed Information
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                  
                  {studentData.fatherName && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Father's Name</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.fatherName}</p>
                    </div>
                  )}
                  {studentData.dob && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date of Birth</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{new Date(studentData.dob).toLocaleDateString()}</p>
                    </div>
                  )}
                  {studentData.gender && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Gender</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.gender}</p>
                    </div>
                  )}
                  {studentData.bloodGroup && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Blood Group</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.bloodGroup}</p>
                    </div>
                  )}
                  {studentData.phone && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Contact No.</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.phone}</p>
                    </div>
                  )}
                  {studentData.email && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Address</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.email}</p>
                    </div>
                  )}
                  {studentData.attendance && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Attendance</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>
                        <span style={{ color: studentData.attendance.percentage >= 75 ? '#15803d' : '#b91c1c' }}>
                          {studentData.attendance.percentage}% 
                        </span>
                        <span style={{ fontSize: '0.875rem', color: '#64748b', marginLeft: '0.5rem' }}>
                          ({studentData.attendance.presentDays}/{studentData.attendance.totalDays} days)
                        </span>
                      </p>
                    </div>
                  )}
                  {studentData.fee && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Fee Status</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>
                        <span style={{ color: studentData.fee.totalFees === 0 ? '#ca8a04' : (studentData.fee.dueFees === 0 ? '#15803d' : '#b91c1c') }}>
                          {studentData.fee.totalFees === 0 ? 'Not Set' : (studentData.fee.dueFees === 0 ? 'Fully Paid' : `₹${studentData.fee.dueFees} Due`)}
                        </span>
                      </p>
                    </div>
                  )}
                  {studentData.department && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Department</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.department}</p>
                    </div>
                  )}
                  {studentData.studyCentre && (
                    <div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Study Centre</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.studyCentre}</p>
                    </div>
                  )}
                  {studentData.address && (
                    <div style={{ gridColumn: '1 / -1' }}>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Address</p>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '1rem', fontWeight: '500', color: '#1e293b' }}>{studentData.address}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StudentVerification;
