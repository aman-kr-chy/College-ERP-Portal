import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const UpdateFeeModal = ({ isOpen, onClose, student, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    totalFees: '',
    paidFees: ''
  });

  useEffect(() => {
    if (student) {
      setFormData({
        totalFees: student.totalFees || '',
        paidFees: student.paidFees || ''
      });
    }
  }, [student]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const val = e.target.value;
    const name = e.target.name;
    setFormData({ 
      ...formData, 
      [name]: val === '' ? val : Number(val) 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.put(`/students/${student._id}`, formData);
      toast.success('Fees updated successfully');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error('Failed to update fees');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '0.75rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', width: '100%', maxWidth: '28rem', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>Update Fees</h2>
            <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.25rem', marginBottom: 0 }}>For {student?.name} ({student?.studentId})</p>
          </div>
          <button 
            onClick={onClose}
            style={{ color: '#94a3b8', border: 'none', background: 'transparent', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#334155', marginBottom: '0.25rem' }}>
                Total Fees (₹)
              </label>
              <input
                type="number"
                name="totalFees"
                value={formData.totalFees}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                min="0"
                required
              />
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#334155', marginBottom: '0.25rem' }}>
                Paid Fees (₹)
              </label>
              <input
                type="number"
                name="paidFees"
                value={formData.paidFees}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                min="0"
                required
              />
            </div>

            <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#475569' }}>Balance Due:</span>
                <span style={{ 
                  fontSize: '1.125rem', 
                  fontWeight: '700', 
                  color: ((Number(formData.totalFees) || 0) - (Number(formData.paidFees) || 0)) > 0 ? '#dc2626' : '#16a34a' 
                }}>
                  ₹{Math.max(0, (Number(formData.totalFees) || 0) - (Number(formData.paidFees) || 0)).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '1rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{ padding: '0.5rem 1rem', color: '#475569', backgroundColor: '#f1f5f9', border: 'none', borderRadius: '0.5rem', fontWeight: '500', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{ padding: '0.5rem 1rem', backgroundColor: '#0891b2', color: 'white', border: 'none', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', cursor: 'pointer', opacity: loading ? 0.5 : 1 }}
            >
              {loading ? (
                <span>Saving...</span>
              ) : (
                <>
                  <Save size={20} />
                  <span>Update Fees</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateFeeModal;
