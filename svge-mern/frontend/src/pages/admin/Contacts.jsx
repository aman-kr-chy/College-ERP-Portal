import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Trash2, CheckCircle, Circle } from 'lucide-react';

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/contacts');
      setContacts(res.data);
    } catch (error) {
      toast.error('Failed to fetch inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleToggleRead = async (id, currentStatus) => {
    try {
      await api.patch(`/contacts/${id}/read`, { isRead: !currentStatus });
      toast.success(currentStatus ? 'Marked as unread' : 'Marked as read');
      fetchContacts();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      try {
        await api.delete(`/contacts/${id}`);
        toast.success('Inquiry deleted');
        fetchContacts();
      } catch (error) {
        toast.error('Failed to delete inquiry');
      }
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1>Contact Inquiries</h1>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Contact Info</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(contact => (
                <React.Fragment key={contact._id}>
                  <tr style={{ backgroundColor: contact.isRead ? 'transparent' : '#eff6ff' }}>
                    <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                    <td>
                      <strong>{contact.name}</strong>
                    </td>
                    <td>
                      <div>{contact.phone}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{contact.email}</div>
                    </td>
                    <td>
                      <div 
                        style={{ cursor: 'pointer', color: 'var(--primary)', fontWeight: '500' }}
                        onClick={() => setExpandedId(expandedId === contact._id ? null : contact._id)}
                      >
                        {contact.subject} (Click to read)
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${contact.isRead ? 'status-approved' : 'status-pending'}`}>
                        {contact.isRead ? 'Read' : 'Unread'}
                      </span>
                    </td>
                    <td>
                      <button 
                        onClick={() => handleToggleRead(contact._id, contact.isRead)} 
                        className="btn-read" 
                        title={contact.isRead ? "Mark Unread" : "Mark Read"}
                      >
                        {contact.isRead ? <CheckCircle size={18} /> : <Circle size={18} />}
                      </button>
                      <button onClick={() => handleDelete(contact._id)} className="btn-delete" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                  {expandedId === contact._id && (
                    <tr>
                      <td colSpan="6" style={{ backgroundColor: '#f8fafc', padding: '1.5rem' }}>
                        <h4 style={{ marginBottom: '0.5rem' }}>Message:</h4>
                        <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-dark)' }}>{contact.message}</p>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
              {contacts.length === 0 && (
                <tr><td colSpan="6" style={{ textAlign: 'center' }}>No inquiries found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Contacts;
