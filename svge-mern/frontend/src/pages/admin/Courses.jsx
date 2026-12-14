import React, { useState, useEffect, useMemo } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Trash2, Plus, Search } from 'lucide-react';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showStudentsModal, setShowStudentsModal] = useState(false);
  const [selectedCourseForStudents, setSelectedCourseForStudents] = useState(null);
  const [courseStudents, setCourseStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/courses');
      setCourses(res.data);
    } catch (error) {
      toast.error('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await api.delete(`/courses/${id}`);
        toast.success('Course deleted');
        fetchCourses();
      } catch (error) {
        toast.error('Failed to delete course');
      }
    }
  };

  const filteredCourses = useMemo(() => {
    return courses.filter(course => 
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [courses, searchTerm]);

  const handleViewStudents = async (course) => {
    if (course.enrolledCount === 0) return;
    
    setSelectedCourseForStudents(course);
    setShowStudentsModal(true);
    setLoadingStudents(true);
    try {
      const res = await api.get(`/students?course=${course.name}`);
      setCourseStudents(res.data);
    } catch (error) {
      toast.error('Failed to fetch enrolled students');
    } finally {
      setLoadingStudents(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Courses</h1>
      </div>

      <div className="dashboard-table-card" style={{ marginTop: '1.5rem' }}>
        <div className="dashboard-table-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '28rem' }}>
            <input 
              type="text" 
              placeholder="Search by name or code..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
            />
            <Search style={{ position: 'absolute', left: '0.75rem', top: '0.625rem', color: '#94a3b8' }} size={20} />
          </div>
        </div>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Duration</th>
                <th>Enrolled</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>Loading...</td>
                </tr>
              ) : filteredCourses.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>No courses found.</td>
                </tr>
              ) : (
                filteredCourses.map((course) => (
                  <tr key={course._id}>
                    <td style={{ fontWeight: '600', color: '#0f172a' }}>{course.name}</td>
                    <td>{course.duration}</td>
                    <td>
                      <span 
                        onClick={() => handleViewStudents(course)}
                        style={{ 
                          fontWeight: '600', 
                          color: '#0891b2', 
                          backgroundColor: '#ecfeff', 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '0.375rem',
                          cursor: course.enrolledCount > 0 ? 'pointer' : 'default',
                          display: 'inline-block'
                        }}
                        title={course.enrolledCount > 0 ? "Click to view enrolled students" : ""}
                      >
                        {course.enrolledCount || 0} Students
                      </span>
                    </td>
                    <td>
                      <span style={{ 
                        display: 'inline-flex', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: '600', borderRadius: '9999px',
                        backgroundColor: course.status === 'active' ? '#dcfce7' : '#fee2e2',
                        color: course.status === 'active' ? '#15803d' : '#b91c1c'
                      }}>
                        {course.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        onClick={() => handleDelete(course._id)} 
                        style={{ padding: '0.5rem', color: '#dc2626', border: 'none', background: 'transparent', cursor: 'pointer' }}
                        title="Delete Course"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showStudentsModal && selectedCourseForStudents && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '1.5rem', width: '90%', maxWidth: '600px', maxHeight: '80vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a' }}>
                Students Enrolled in {selectedCourseForStudents.name}
              </h2>
              <button 
                onClick={() => setShowStudentsModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}
              >
                &times;
              </button>
            </div>

            {loadingStudents ? (
              <p style={{ textAlign: 'center', color: '#64748b', padding: '2rem 0' }}>Loading students...</p>
            ) : courseStudents.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#64748b', padding: '2rem 0' }}>No students found for this course.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {courseStudents.map(student => (
                  <div key={student._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}>
                    <div>
                      <h3 style={{ fontWeight: '600', color: '#0f172a', margin: 0 }}>{student.name}</h3>
                      <p style={{ fontSize: '0.875rem', color: '#64748b', margin: '0.25rem 0 0 0' }}>{student.email} | {student.phone}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#334155' }}>ID: {student.studentId}</span>
                      <br/>
                      <span style={{ 
                        display: 'inline-flex', padding: '0.125rem 0.375rem', fontSize: '0.7rem', fontWeight: '600', borderRadius: '9999px', marginTop: '0.25rem',
                        backgroundColor: student.status === 'active' ? '#dcfce7' : '#fee2e2',
                        color: student.status === 'active' ? '#15803d' : '#b91c1c'
                      }}>
                        {student.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
