import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Trash2, CheckCircle, Circle, ChevronDown, ChevronUp } from 'lucide-react';

const Admissions = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await api.get('/applications');
      setApplications(res.data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await api.delete(`/applications/${id}`);
        toast.success('Application deleted');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };

  const handleStatusChange = async (id, currentStatus) => {
    const newStatus = currentStatus === 'pending' ? 'successfully' : 'pending';
    if (window.confirm(`Are you sure you want to mark this application as ${newStatus}?`)) {
      try {
        await api.put(`/applications/${id}/status`, { status: newStatus });
        toast.success(`Application marked as ${newStatus}`);
        fetchApplications();
      } catch (error) {
        toast.error('Failed to update status');
      }
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1>Admission Forms</h1>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Applicant Details</th>
                <th>Course & Qual.</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <React.Fragment key={app._id}>
                  <tr style={{ backgroundColor: '#fff' }}>
                    <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                    <td>
                      <strong>{app.name}</strong>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{app.phone}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{app.email}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: '500', color: 'var(--primary)' }}>{app.course}</div>
                      <div style={{ fontSize: '0.85rem' }}>{app.qualification}</div>
                    </td>
                    <td>
                      <div>{app.city},</div>
                      <div>{app.state}</div>
                    </td>
                    <td>
                      <button 
                        onClick={() => handleStatusChange(app._id, app.status)}
                        className={`status-badge status-${app.status}`}
                        style={{ border: 'none', cursor: 'pointer' }}
                        title="Click to toggle status"
                      >
                        {app.status.toUpperCase()}
                      </button>
                    </td>
                    <td>
                      <button 
                        onClick={() => setExpandedId(expandedId === app._id ? null : app._id)}
                        className="btn-edit"
                        style={{ marginRight: '10px' }}
                        title="View Details"
                      >
                        {expandedId === app._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                      <button onClick={() => handleDelete(app._id)} className="btn-delete" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                  {expandedId === app._id && (
                    <tr>
                      <td colSpan="6" style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderBottom: '2px solid #e2e8f0' }}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem' }}>Student Details</h4>
                            <p><strong>Gender:</strong> {app.gender || 'N/A'}</p>
                            <p><strong>Date of Birth:</strong> {app.dob ? new Date(app.dob).toLocaleDateString() : 'N/A'}</p>
                            <p><strong>Blood Group:</strong> {app.bloodGroup || 'N/A'}</p>
                            <p><strong>Hobby:</strong> {app.hobby || 'N/A'}</p>
                            <p><strong>Address:</strong> {app.address || 'N/A'}</p>
                          </div>
                          <div>
                            <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem' }}>Parent Details</h4>
                            <p><strong>Name:</strong> {app.parentName || 'N/A'}</p>
                            <p><strong>Mobile:</strong> {app.parentMobile || 'N/A'}</p>
                            <p><strong>Email:</strong> {app.parentEmail || 'N/A'}</p>
                          </div>
                        </div>
                        
                        <div style={{ marginTop: '1.5rem' }}>
                          <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem' }}>Message from Applicant</h4>
                          <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-dark)' }}>{app.message || 'No message provided.'}</p>
                        </div>
                        
                        <div style={{ marginTop: '1.5rem' }}>
                          <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem' }}>Uploaded Documents</h4>
                          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
                            {app.marksheet10th && <li><a href={app.marksheet10th} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>10th Marksheet</a></li>}
                            {app.marksheet12th && <li><a href={app.marksheet12th} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>12th Marksheet</a></li>}
                            {app.aadharCard && <li><a href={app.aadharCard} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Aadhar Card</a></li>}
                            {app.photo && <li><a href={app.photo} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Passport Photo</a></li>}
                            {app.signature && <li><a href={app.signature} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Student Signature</a></li>}
                            {!app.marksheet10th && !app.marksheet12th && !app.aadharCard && !app.photo && !app.signature && <li>No documents uploaded</li>}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
              {applications.length === 0 && (
                <tr><td colSpan="6" style={{ textAlign: 'center' }}>No applications found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admissions;
