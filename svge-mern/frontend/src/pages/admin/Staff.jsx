import React, { useState, useEffect, useMemo } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Trash2, Plus, Search, Edit, Download } from 'lucide-react';
import AddStaffModal from '../../components/admin/AddStaffModal';
import EditStaffModal from '../../components/admin/EditStaffModal';
import { AuthContext } from '../../context/AuthContext';
import { useContext } from 'react';
import downloadUrl from '../../api/downloadUrl';

const Staff = () => {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === 'admin';
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const res = await api.get('/staff');
      setStaffList(res.data);
    } catch (error) {
      toast.error('Failed to fetch staff');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this management record?')) {
      try {
        await api.delete(`/staff/${id}`);
        toast.success('Management deleted');
        fetchStaff();
      } catch (error) {
        toast.error('Failed to delete management');
      }
    }
  };

  const filteredStaff = useMemo(() => {
    return staffList.filter(staff => 
      (staff.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (staff.staffId?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );
  }, [staffList, searchTerm]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Management</h1>
        {isAdmin && (
          <button 
            onClick={() => setIsAddModalOpen(true)}
            style={{ backgroundColor: '#0891b2', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', cursor: 'pointer', fontWeight: '500' }}
          >
            <Plus size={20} />
            <span>Add Management</span>
          </button>
        )}
      </div>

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
                <th>Designation</th>
                <th>Contact</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>Loading...</td>
                </tr>
              ) : filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>No management found.</td>
                </tr>
              ) : (
                filteredStaff.map((staff) => (
                  <tr key={staff._id}>
                    <td style={{ fontWeight: '500' }}>{staff.staffId}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {staff.photo ? (
                          <img 
                            src={staff.photo.startsWith('http') ? staff.photo : `${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '')}${staff.photo}`} 
                            alt={staff.name} 
                            style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', objectFit: 'cover' }} 
                          />
                        ) : (
                          <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', backgroundColor: '#cffafe', color: '#0891b2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                            {staff.name ? staff.name.charAt(0).toUpperCase() : '?'}
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: '500', color: '#0f172a' }}>{staff.name || 'Unknown'}</div>
                        </div>
                      </div>
                    </td>
                    <td>{staff.course}</td>
                    <td>{staff.designation}</td>
                    <td>
                      <div>{staff.phone}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{staff.email}</div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        onClick={() => window.open(downloadUrl(`/staff/${staff._id}/idcard`), '_blank')}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', color: '#10b981', border: '1px solid #10b981', borderRadius: '0.375rem', background: '#ecfdf5', cursor: 'pointer', marginRight: '0.5rem' }}
                        title="Download ID Card"
                      >
                        <Download size={16} />
                        <span style={{ fontSize: '0.75rem', fontWeight: '500' }}>Download ID Card</span>
                      </button>
                      {isAdmin && (
                        <>
                          <button 
                            onClick={() => {
                              setSelectedStaff(staff);
                              setIsEditModalOpen(true);
                            }}
                            style={{ padding: '0.5rem', color: '#2563eb', border: 'none', background: 'transparent', cursor: 'pointer' }}
                            title="Edit Management"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(staff._id)} 
                            style={{ padding: '0.5rem', color: '#dc2626', border: 'none', background: 'transparent', cursor: 'pointer' }}
                            title="Delete Management"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddStaffModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSuccess={fetchStaff} 
      />

      <EditStaffModal 
        isOpen={isEditModalOpen} 
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedStaff(null);
        }} 
        staffData={selectedStaff}
        onSuccess={fetchStaff} 
      />
    </div>
  );
};

export default Staff;
