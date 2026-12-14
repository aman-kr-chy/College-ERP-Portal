import React, { useState, useEffect, useMemo } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Search, IndianRupee, Edit, Download } from 'lucide-react';
import UpdateFeeModal from '../../components/admin/UpdateFeeModal';
import { ComposedChart, Area, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import downloadUrl from '../../api/downloadUrl';

const Fees = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [graphData, setGraphData] = useState({ monthly: [], yearly: [] });
  const [graphMode, setGraphMode] = useState('monthly');
  const [statsLoading, setStatsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      const res = await api.get('/fees/stats');
      setGraphData(res.data);
    } catch (error) {
      console.error('Failed to fetch fee stats', error);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/students');
      setStudents(res.data);
    } catch (error) {
      toast.error('Failed to fetch students for fees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchStats();
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter(student => 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.course?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [students, searchTerm]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Fees Management</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ backgroundColor: '#ecfeff', padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid #cffafe', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <IndianRupee size={18} color="#0891b2" />
            <span style={{ color: '#0891b2', fontWeight: '600' }}>
              Total Collected: ₹{graphData.yearly.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mt-6 mb-6">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>Fee Collection Trend</h2>
          <div style={{ display: 'flex', gap: '0.25rem', backgroundColor: '#f1f5f9', padding: '0.25rem', borderRadius: '0.5rem' }}>
            <button 
              style={{ padding: '0.375rem 1rem', fontSize: '0.875rem', fontWeight: '500', borderRadius: '0.375rem', border: 'none', cursor: 'pointer', transition: 'all 0.2s', backgroundColor: graphMode === 'monthly' ? 'white' : 'transparent', color: graphMode === 'monthly' ? '#ea580c' : '#475569', boxShadow: graphMode === 'monthly' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}
              onClick={() => setGraphMode('monthly')}
            >
              Monthly
            </button>
            <button 
              style={{ padding: '0.375rem 1rem', fontSize: '0.875rem', fontWeight: '500', borderRadius: '0.375rem', border: 'none', cursor: 'pointer', transition: 'all 0.2s', backgroundColor: graphMode === 'yearly' ? 'white' : 'transparent', color: graphMode === 'yearly' ? '#ea580c' : '#475569', boxShadow: graphMode === 'yearly' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}
              onClick={() => setGraphMode('yearly')}
            >
              Yearly
            </button>
          </div>
        </div>
        
        {statsLoading ? (
          <div className="h-72 flex items-center justify-center text-slate-500">Loading graph...</div>
        ) : graphData[graphMode]?.length === 0 ? (
          <div className="h-72 flex items-center justify-center text-slate-500">No collection data yet.</div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={graphData[graphMode]} margin={{ top: 20, right: 10, left: 30, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-5} tickFormatter={(value) => `₹${value / 1000}k`} />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div style={{ backgroundColor: 'white', padding: '12px', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', border: '1px solid #e2e8f0' }}>
                          <p style={{ color: '#475569', fontWeight: 'bold', margin: '0 0 4px 0' }}>{label}</p>
                          <p style={{ color: '#ea580c', margin: 0, fontWeight: '500' }}>
                            Collected: ₹{payload[0].value.toLocaleString()}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                
                {/* Background Area for smooth entry animation */}
                <Area type="monotone" dataKey="amount" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" isAnimationActive={true} animationDuration={2500} animationEasing="ease-in-out" />
                
                {/* Interactive Bars */}
                <Bar 
                  dataKey="amount" 
                  radius={[6, 6, 0, 0]} 
                  isAnimationActive={true}
                  animationDuration={2000}
                  animationBegin={400}
                  animationEasing="ease-out"
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(-1)}
                  barSize={40}
                >
                  {graphData[graphMode]?.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={activeIndex === index ? '#ea580c' : '#f97316'} 
                      style={{ transition: 'all 0.3s ease', opacity: activeIndex === -1 || activeIndex === index ? 1 : 0.6 }}
                    />
                  ))}
                </Bar>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <UpdateFeeModal 
        isOpen={!!editingStudent}
        student={editingStudent}
        onClose={() => setEditingStudent(null)}
        onSuccess={() => { fetchStudents(); fetchStats(); }}
      />

      <div className="dashboard-table-card" style={{ marginTop: '1.5rem' }}>
        <div className="dashboard-table-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '28rem' }}>
            <input 
              type="text" 
              placeholder="Search by student name, ID, or course..." 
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
                <th>Student Name</th>
                <th>Course</th>
                <th>Total Fees</th>
                <th>Paid Fees</th>
                <th>Balance Due</th>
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
                filteredStudents.map((student) => {
                  const total = student.totalFees || 0;
                  const paid = student.paidFees || 0;
                  const due = total - paid;
                  
                  return (
                    <tr key={student._id}>
                      <td style={{ fontWeight: '500' }}>{student.studentId}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          {student.photo ? (
                            <img src={student.photo.startsWith('http') ? student.photo : `${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '')}${student.photo}`} alt={student.name} style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', objectFit: 'cover' }} />
                          ) : (
                            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', backgroundColor: '#cffafe', color: '#0891b2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                              {student.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <div style={{ fontWeight: '500', color: '#0f172a' }}>{student.name}</div>
                          </div>
                        </div>
                      </td>
                      <td>{student.course}</td>
                      <td style={{ fontWeight: '500', color: '#334155' }}>₹{total.toLocaleString()}</td>
                      <td style={{ fontWeight: '500', color: '#15803d' }}>₹{paid.toLocaleString()}</td>
                      <td>
                        <span style={{ 
                          display: 'inline-flex', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: '600', borderRadius: '9999px',
                          backgroundColor: due > 0 ? '#fee2e2' : (total === 0 ? '#fef3c7' : '#dcfce7'),
                          color: due > 0 ? '#b91c1c' : (total === 0 ? '#b45309' : '#15803d')
                        }}>
                          {total === 0 ? 'Unpaid' : (due > 0 ? `₹${due.toLocaleString()} Due` : 'Fully Paid')}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button 
                          onClick={() => setEditingStudent(student)} 
                          style={{ padding: '0.5rem 0.75rem', color: '#2563eb', border: '1px solid #dbeafe', background: '#eff6ff', cursor: 'pointer', borderRadius: '0.375rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                          title="Update Fees"
                        >
                          <Edit size={16} />
                          <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Update</span>
                        </button>
                        {student.paidFees > 0 && (
                          <button 
                            onClick={() => window.open(downloadUrl(`/students/${student._id}/feereceipt`), '_blank')}
                            style={{ padding: '0.5rem 0.75rem', color: '#16a34a', border: '1px solid #dcfce7', background: '#f0fdf4', cursor: 'pointer', borderRadius: '0.375rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                            title="Download Receipt"
                          >
                            <Download size={16} />
                            <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Receipt</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Fees;
