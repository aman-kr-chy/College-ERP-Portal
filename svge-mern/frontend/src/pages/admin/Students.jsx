import React, { useState, useEffect, useMemo } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Trash2, Plus, Search, Edit, Download } from 'lucide-react';
import AddStudentModal from '../../components/admin/AddStudentModal';
import EditStudentModal from '../../components/admin/EditStudentModal';
import downloadUrl from '../../api/downloadUrl';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/students');
      setStudents(res.data);
    } catch (error) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      try {
        await api.delete(`/students/${id}`);
        toast.success('Student deleted');
        fetchStudents();
      } catch (error) {
        toast.error('Failed to delete student');
      }
    }
  };

  const filteredStudents = useMemo(() => {
    return students.filter(student => 
      (student.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (student.studentId?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );
  }, [students, searchTerm]);

  const getImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '');
    return `${baseUrl}${path}`;
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Students Management</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          style={{ backgroundColor: '#0891b2', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', cursor: 'pointer', fontWeight: '500' }}
        >
          <Plus size={20} />
          <span>Add Student</span>
        </button>
      </div>

      <AddStudentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchStudents} 
      />

      <EditStudentModal 
        isOpen={!!editingStudent} 
        student={editingStudent} 
        onClose={() => setEditingStudent(null)} 
        onSuccess={fetchStudents} 
      />

      <div className="dashboard-table-card" style={{ marginTop: '1.5rem' }}>
        <div className="dashboard-table-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '28rem' }}>
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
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
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Session</th>
                <th>Contact</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>Loading...</td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>No students found.</td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student._id}>
                    <td style={{ fontWeight: '500' }}>{student.studentId}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {student.photo ? (
                          <img src={getImageUrl(student.photo)} alt={student.name} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', objectFit: 'cover' }} />
                        ) : (
                          <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', backgroundColor: '#cffafe', color: '#0891b2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                            {student.name ? student.name.charAt(0).toUpperCase() : '?'}
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: '500', color: '#0f172a' }}>{student.name || 'Unknown'}</div>
                        </div>
                      </div>
                    </td>
                    <td>{student.course}</td>
                    <td style={{ color: '#475569', fontWeight: '500' }}>{student.session || 'N/A'}</td>
                    <td>
                      <div>{student.phone}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{student.email}</div>
                    </td>
                    <td>
                      <span style={{ 
                        display: 'inline-flex', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: '600', borderRadius: '9999px',
                        backgroundColor: student.status === 'active' ? '#dcfce7' : '#fee2e2',
                        color: student.status === 'active' ? '#15803d' : '#b91c1c'
                      }}>
                        {student.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        onClick={() => window.open(downloadUrl(`/students/${student._id}/idcard`), '_blank')} 
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', color: '#10b981', border: '1px solid #10b981', borderRadius: '0.375rem', background: '#ecfdf5', cursor: 'pointer', marginRight: '0.5rem' }}
                        title="Download ID Card"
                      >
                        <Download size={16} />
                        <span style={{ fontSize: '0.75rem', fontWeight: '500' }}>Download ID Card</span>
                      </button>
                      <button 
                        onClick={() => setEditingStudent(student)} 
                        style={{ padding: '0.5rem', color: '#2563eb', border: 'none', background: 'transparent', cursor: 'pointer' }}
                        title="Edit Student"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(student._id)} 
                        style={{ padding: '0.5rem', color: '#dc2626', border: 'none', background: 'transparent', cursor: 'pointer' }}
                        title="Delete Student"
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
    </div>
  );
};

export default Students;
