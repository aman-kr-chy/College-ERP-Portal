import React, { useState, useEffect, useMemo } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Trash2, Plus, Search, Edit, Upload } from 'lucide-react';

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    linkUrl: '',
    isActive: true
  });
  const [documentFile, setDocumentFile] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/notices');
      setNotices(res.data);
    } catch (error) {
      toast.error('Failed to fetch notices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        await api.delete(`/notices/${id}`);
        toast.success('Notice deleted');
        fetchNotices();
      } catch (error) {
        toast.error('Failed to delete notice');
      }
    }
  };

  const handleToggleActive = async (notice) => {
    try {
      await api.put(`/notices/${notice._id}`, { isActive: !notice.isActive });
      toast.success(`Notice marked as ${!notice.isActive ? 'Active' : 'Inactive'}`);
      fetchNotices();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = new FormData();
      submitData.append('title', formData.title);
      submitData.append('content', formData.content);
      submitData.append('isActive', formData.isActive);
      if (formData.linkUrl) submitData.append('linkUrl', formData.linkUrl);
      if (documentFile) submitData.append('document', documentFile);
      if (photoFile) submitData.append('photo', photoFile);

      await api.post('/notices', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Notice created successfully!');
      setShowAddModal(false);
      setFormData({ title: '', content: '', linkUrl: '', isActive: true });
      setDocumentFile(null);
      setPhotoFile(null);
      fetchNotices();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create notice');
    }
  };

  const filteredNotices = useMemo(() => {
    return notices.filter(notice => 
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [notices, searchTerm]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Notices</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          style={{ backgroundColor: '#0891b2', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', cursor: 'pointer', fontWeight: '500' }}
        >
          <Plus size={20} />
          <span>Add Notice</span>
        </button>
      </div>

      <div className="dashboard-table-card" style={{ marginTop: '1.5rem' }}>
        <div className="dashboard-table-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '28rem' }}>
            <input 
              type="text" 
              placeholder="Search by title or content..." 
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
                <th>Title</th>
                <th>Content</th>
                <th>Date</th>
                <th>Status (Public site)</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: '#64748b' }}>Loading...</td>
                </tr>
              ) : filteredNotices.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: '#64748b' }}>No notices found.</td>
                </tr>
              ) : (
                filteredNotices.map((notice) => (
                  <tr key={notice._id}>
                    <td style={{ fontWeight: '600', color: '#0f172a' }}>{notice.title}</td>
                    <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{notice.content}</td>
                    <td>{new Date(notice.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button 
                        onClick={() => handleToggleActive(notice)}
                        style={{ 
                          display: 'inline-flex', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: '600', borderRadius: '9999px',
                          backgroundColor: notice.isActive ? '#dcfce7' : '#fee2e2',
                          color: notice.isActive ? '#15803d' : '#b91c1c',
                          border: 'none', cursor: 'pointer'
                        }}>
                        {notice.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        onClick={() => handleDelete(notice._id)} 
                        style={{ padding: '0.5rem', color: '#dc2626', border: 'none', background: 'transparent', cursor: 'pointer' }}
                        title="Delete Notice"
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

      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', padding: '1.5rem', width: '90%', maxWidth: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a' }}>Add New Notice</h2>
              <button 
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' }}>Title</label>
                <input 
                  type="text" 
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '0.375rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' }}>Content</label>
                <textarea 
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows="4"
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '0.375rem', border: '1px solid #cbd5e1', outline: 'none', resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' }}>External Link (Optional)</label>
                <input 
                  type="url" 
                  placeholder="https://example.com"
                  value={formData.linkUrl}
                  onChange={(e) => setFormData({...formData, linkUrl: e.target.value})}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '0.375rem', border: '1px solid #cbd5e1', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' }}>Upload Document (Optional)</label>
                  <div style={{ position: 'relative', border: '1px solid #cbd5e1', borderRadius: '0.375rem', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', color: '#2563eb', fontWeight: '500', backgroundColor: 'white' }}>
                    <Upload size={18} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '150px' }}>{documentFile ? documentFile.name : 'Add file'}</span>
                    <input 
                      type="file" 
                      onChange={(e) => setDocumentFile(e.target.files[0])}
                      style={{ opacity: 0, position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'pointer' }}
                    />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#334155' }}>Upload Photo (Optional)</label>
                  <div style={{ position: 'relative', border: '1px solid #cbd5e1', borderRadius: '0.375rem', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', color: '#2563eb', fontWeight: '500', backgroundColor: 'white' }}>
                    <Upload size={18} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '150px' }}>{photoFile ? photoFile.name : 'Add file'}</span>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => setPhotoFile(e.target.files[0])}
                      style={{ opacity: 0, position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'pointer' }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input 
                  type="checkbox" 
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                />
                <label htmlFor="isActive" style={{ fontWeight: '500', color: '#334155' }}>Set as Active (Visible on public site)</label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  style={{ padding: '0.5rem 1rem', borderRadius: '0.375rem', border: '1px solid #cbd5e1', background: 'white', cursor: 'pointer', fontWeight: '500' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={{ padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', background: '#0891b2', color: 'white', cursor: 'pointer', fontWeight: '500' }}
                >
                  Save Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notices;
