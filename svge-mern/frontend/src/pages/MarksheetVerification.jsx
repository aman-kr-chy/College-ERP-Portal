import React, { useState } from 'react';
import { Search, CheckCircle, User, BookOpen, Hash, ShieldCheck, XCircle, Calendar, FileText } from 'lucide-react';
import api from '../api/axios';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MarksheetVerification = () => {
  const [year, setYear] = useState('Year 1');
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
      // For now we just verify the student exists using the existing endpoint
      const response = await api.get(`/students/verify/${enrollmentNo}`);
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

  const getYearKey = (selectedYearStr) => {
    if (selectedYearStr.includes('Year 1')) return 'year1';
    if (selectedYearStr.includes('Year 2')) return 'year2';
    if (selectedYearStr.includes('Year 3')) return 'year3';
    if (selectedYearStr.includes('Year 4')) return 'year4';
    return 'year1';
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar />
      <LogoHeader />
      <Navbar />
      
      <main style={{ flex: 1, padding: '4rem 1rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <h1 style={{ color: '#7f1d1d', fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Marksheet Verification
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '3rem' }}>
            Verify and preview student marksheets for Year 1 & 2.
          </p>

          <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', textAlign: 'left' }}>
            <form onSubmit={handleVerify}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                
                {/* Enrollment Number Field */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Enrollment No.
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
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

                {/* Year Field */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: '#475569', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Select Year
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <select 
                      value={year} 
                      onChange={(e) => setYear(e.target.value)}
                      style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', color: '#1e293b', fontSize: '1rem', outline: 'none', appearance: 'none', backgroundColor: '#fff', cursor: 'pointer' }}
                    >
                      <option value="Year 1 (First Year)">Year 1 (First Year)</option>
                      <option value="Year 2 (Second Year)">Year 2 (Second Year)</option>
                      <option value="Year 3 (Third Year)">Year 3 (Third Year)</option>
                      <option value="Year 4 (Fourth Year)">Year 4 (Fourth Year)</option>
                    </select>
                    <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                  </div>
                </div>

              </div>

              <button 
                type="submit" 
                disabled={loading}
                style={{ width: '100%', backgroundColor: '#17114b', color: 'white', padding: '1rem', borderRadius: '8px', border: 'none', fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '1px', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'VERIFYING...' : 'VERIFY & PREVIEW MARKSHEET'} {loading ? null : <ShieldCheck size={18} />}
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
                  <div>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={14} /> Marksheet Year
                    </p>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '1.125rem', fontWeight: 'bold', color: '#0f172a' }}>{year}</p>
                  </div>
                </div>
              </div>

              {/* Marksheet Display or Placeholder */}
              {studentData.marksheets && studentData.marksheets[getYearKey(year)] ? (
                <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
                  <h4 style={{ color: '#334155', fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem' }}>{year} Marksheet</h4>
                  
                  <div style={{ backgroundColor: '#f1f5f9', padding: '1rem', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '1.5rem' }}>
                    <img 
                      src={getImageUrl(studentData.marksheets[getYearKey(year)])} 
                      alt={`${year} Marksheet for ${studentData.name}`} 
                      style={{ maxWidth: '100%', maxHeight: '800px', objectFit: 'contain', borderRadius: '4px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} 
                    />
                  </div>
                  
                  <div>
                    <a href={getImageUrl(studentData.marksheets[getYearKey(year)])} download target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#0ea5e9', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', transition: 'background-color 0.2s' }}>
                      View / Download Marksheet
                    </a>
                  </div>
                </div>
              ) : (
                <div style={{ marginTop: '2.5rem', padding: '1.5rem', backgroundColor: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: '8px', textAlign: 'center' }}>
                  <FileText size={48} color="#94a3b8" style={{ margin: '0 auto 1rem' }} />
                  <h4 style={{ margin: '0 0 0.5rem', color: '#334155', fontSize: '1.125rem' }}>Marksheet Not Uploaded Yet</h4>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.875rem' }}>
                    The marksheet for {studentData.name} ({year}) has not been uploaded to the digital registry yet. Please contact administration.
                  </p>
                </div>
              )}

            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MarksheetVerification;
