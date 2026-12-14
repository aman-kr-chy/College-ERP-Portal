import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Calendar, UserCheck, TrendingUp, AlertCircle, ChevronDown, ChevronUp, Save, CheckCircle, XCircle, BarChart2, ClipboardCheck, Clock } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import './Attendance.css';

const Attendance = () => {
  const [activeTab, setActiveTab] = useState('overview'); // overview, mark
  
  // Overview State
  const [students, setStudents] = useState([]);
  const [overviewLoading, setOverviewLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedStudent, setExpandedStudent] = useState(null);
  const [graphData, setGraphData] = useState([]);
  const [graphLoading, setGraphLoading] = useState(false);

  // Mark Attendance State
  const [formData, setFormData] = useState({
    course: 'B.Sc. Nursing',
    semester: 'Semester 1',
    date: new Date().toISOString().split('T')[0],
    subject: 'General',
    faculty: ''
  });
  const [batchLoading, setBatchLoading] = useState(false);
  const [batchStudents, setBatchStudents] = useState([]);
  const [batchError, setBatchError] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const ALL_COURSES = [
    'B.Sc.Nursing', 'GNM', 'ANM', 'BBA', 'BCA', 'MBA', 'MCA', 'PGDM', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Computer Science Engineering - CSE', 'ECE', 'Information Technology', 'EEE', 'DMLT', 'BMLT', 'DOTA', 'BOTT', 'DPT', 'BPT', 'DRIT', 'BRIT'
  ];
  const ALL_SEMESTERS = ['1', '2', '3', '4', '5', '6', '7', '8'];

  // Form Options
  const [courses, setCourses] = useState(ALL_COURSES);
  const [semesters, setSemesters] = useState(ALL_SEMESTERS);

  useEffect(() => {
    fetchAttendanceSummary();
  }, []);

  const fetchAttendanceSummary = async () => {
    try {
      setOverviewLoading(true);
      const response = await api.get('/attendance/summary');
      // Combine dynamic and static to ensure all are available
      const uniqueCourses = [...new Set([...ALL_COURSES, ...response.data.map(s => s.course)])].filter(Boolean);
      const uniqueSemesters = [...new Set([...ALL_SEMESTERS, ...response.data.map(s => s.semester)])].filter(Boolean);
      setCourses(uniqueCourses);
      setSemesters(uniqueSemesters);
      
      // Update form defaults if currently empty or invalid
      setFormData(prev => ({
        ...prev,
        course: prev.course && uniqueCourses.includes(prev.course) ? prev.course : (uniqueCourses[0] || ''),
        semester: prev.semester && uniqueSemesters.includes(prev.semester) ? prev.semester : (uniqueSemesters[0] || '')
      }));

      // Group students by course
      const grouped = response.data.reduce((acc, student) => {
        if (!acc[student.course]) {
          acc[student.course] = [];
        }
        acc[student.course].push(student);
        return acc;
      }, {});
      
      setStudents(grouped);
      setOverviewLoading(false);
    } catch (err) {
      setError('Failed to load attendance data');
      setOverviewLoading(false);
    }
  };

  const handleExpandStudent = async (studentId) => {
    if (expandedStudent === studentId) {
      setExpandedStudent(null);
      return;
    }

    setExpandedStudent(studentId);
    setGraphLoading(true);
    
    try {
      const response = await api.get(`/attendance/student/${studentId}`);
      setGraphData(response.data);
      setGraphLoading(false);
    } catch (err) {
      console.error('Error fetching graph data', err);
      setGraphLoading(false);
    }
  };

  const fetchBatch = async (e) => {
    e.preventDefault();
    setBatchLoading(true);
    setBatchError(null);
    
    try {
      const res = await api.get('/attendance/batch', {
        params: {
          course: formData.course,
          semester: formData.semester,
          date: formData.date,
          subject: formData.subject
        }
      });
      setBatchStudents(res.data);
    } catch (err) {
      setBatchError('Failed to fetch students. Please try again.');
    } finally {
      setBatchLoading(false);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setBatchStudents(prev => 
      prev.map(st => st.student === studentId ? { ...st, status } : st)
    );
  };

  const markAll = (status) => {
    setBatchStudents(prev => prev.map(st => ({ ...st, status })));
  };

  const saveAttendance = async () => {
    if (batchStudents.length === 0) return;
    
    setBatchLoading(true);
    setBatchError(null);

    try {
      await api.post('/attendance/batch', {
        date: formData.date,
        subject: formData.subject,
        faculty: formData.faculty,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        records: batchStudents.map(s => ({ student: s.student, status: s.status, remarks: s.remarks }))
      });
      toast.success('Attendance saved successfully!');
    } catch (err) {
      setBatchError('Failed to save attendance.');
    } finally {
      setBatchLoading(false);
    }
  };

  return (
    <div className="dashboard-content attendance-dashboard">
      <div className="dashboard-header animated-header flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="header-title-wrapper">
          <div className="header-icon-container bg-gradient-orange">
            <Calendar size={28} className="text-white" />
          </div>
          <div>
            <h1 className="gradient-text-orange">Student Attendance</h1>
            <p>Manage and track daily attendance records.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 flex-wrap md:flex-nowrap">
          <div className="bg-slate-100/80 p-2 rounded-2xl flex border border-slate-200/60 shadow-inner w-full sm:w-auto">
            <div className="flex justify-center items-center gap-3 font-mono text-lg font-bold text-slate-700 bg-white border border-slate-200/50 rounded-xl shadow-sm px-10 min-w-[220px] h-14 hover:bg-slate-50 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default w-full" style={{ letterSpacing: '1.5px' }}>
              <Clock size={22} className="text-orange-500" />
              <span>{currentTime.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
            </div>
          </div>

          <div className="bg-slate-100/80 p-2 rounded-2xl flex flex-wrap sm:flex-nowrap gap-2 border border-slate-200/60 shadow-inner w-full sm:w-auto">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`flex items-center justify-center gap-3 h-14 min-w-[220px] px-8 text-lg font-bold rounded-xl transition-all duration-300 whitespace-nowrap flex-1 sm:flex-none ${activeTab === 'overview' ? 'bg-white text-orange-600 shadow-md scale-105 ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'}`}
            >
              <BarChart2 size={24} className={activeTab === 'overview' ? 'text-orange-500' : 'text-slate-400'} /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('mark')}
              className={`flex items-center justify-center gap-3 h-14 min-w-[260px] px-8 text-lg font-bold rounded-xl transition-all duration-300 whitespace-nowrap flex-1 sm:flex-none ${activeTab === 'mark' ? 'bg-white text-orange-600 shadow-md scale-105 ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'}`}
            >
              <ClipboardCheck size={24} className={activeTab === 'mark' ? 'text-orange-500' : 'text-slate-400'} /> Mark Daily Attendance
            </button>
          </div>
        </div>
      </div>

      {error && <div className="error-message"><AlertCircle size={20} /> {error}</div>}

      <div className="attendance-content">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          overviewLoading ? (
            <div className="flex-center p-12">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="table-card">
              {Object.keys(students).length === 0 ? (
                <div className="empty-state">
                  <UserCheck size={48} className="text-slate-300 mb-4" />
                  <h3>No Active Students Found</h3>
                  <p>There are no active students to display attendance for.</p>
                </div>
              ) : (
                <div className="students-list">
                  {Object.keys(students).map(course => (
                    <div key={course} className="mb-8">
                      <h2 className="text-xl font-bold text-slate-800 mb-4 px-2 border-b border-slate-200 pb-2">{course}</h2>
                      <div className="flex flex-col gap-4">
                        {students[course].map((student) => (
                          <div key={student._id} className={`student-attendance-card ${expandedStudent === student._id ? 'expanded' : ''}`}>
                            <div className="student-header" onClick={() => handleExpandStudent(student._id)}>
                              <div className="student-info">
                                <div className="student-avatar">
                                  {student.name ? student.name.charAt(0).toUpperCase() : '?'}
                                </div>
                                <div>
                                  <h3>{student.name}</h3>
                                  <p className="student-meta">{student.studentId} • {student.course} ({student.semester})</p>
                                  <p className="student-admission">Enrolled: {student.admissionDate ? new Date(student.admissionDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'N/A'}</p>
                                </div>
                              </div>
                              
                              <div className="attendance-stats">
                                <div className="stat-box min-w-[120px]">
                                  <span className="stat-label">This Month ({student.monthlyTotal} days)</span>
                                  <div className="flex items-center gap-2">
                                    <span className={`stat-value ${student.monthlyPercentage >= 75 ? 'good' : 'warning'}`}>
                                      {student.monthlyPercentage}%
                                    </span>
                                  </div>
                                  <div className="text-xs mt-1 text-slate-500 font-medium">
                                    <span className="text-emerald-600">{student.monthlyPresent}P</span> / <span className="text-rose-600">{student.monthlyAbsent}A</span>
                                  </div>
                                </div>
                                <div className="stat-box">
                                  <span className="stat-label">Yearly</span>
                                  <span className={`stat-value ${student.yearlyPercentage >= 75 ? 'good' : 'warning'}`}>
                                    {student.yearlyPercentage}%
                                  </span>
                                </div>
                                <div className="expand-icon">
                                  {expandedStudent === student._id ? <ChevronUp /> : <ChevronDown />}
                                </div>
                              </div>
                            </div>

                            {expandedStudent === student._id && (
                              <div className="student-graph-section animation-slide-down">
                                <h4><TrendingUp size={18} /> Attendance Trend</h4>
                                {graphLoading ? (
                                  <div className="graph-loading">Loading chart data...</div>
                                ) : graphData.length === 0 ? (
                                  <div className="graph-empty">No attendance records found for this student.</div>
                                ) : (
                                  <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={250}>
                                      <AreaChart data={graphData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                          <linearGradient id="colorPercent" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                                          </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(tick) => `${tick}%`} />
                                        <Tooltip 
                                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                          formatter={(value, name) => [`${value}%`, 'Attendance']}
                                        />
                                        <Area type="monotone" dataKey="percentage" stroke="#ea580c" fillOpacity={1} fill="url(#colorPercent)" strokeWidth={3} />
                                      </AreaChart>
                                    </ResponsiveContainer>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        )}

        {/* MARK ATTENDANCE TAB */}
        {activeTab === 'mark' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-6">
              <div className="p-6" style={{ padding: '24px' }}>
                <form onSubmit={fetchBatch} className="flex flex-wrap items-end gap-5">
                  <div className="flex-1 min-w-[200px]">
                    <label className="block text-base font-semibold text-slate-700 mb-2">Course</label>
                    <select 
                      value={formData.course} 
                      onChange={(e) => setFormData({...formData, course: e.target.value})}
                      className="w-full px-4 text-base border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all shadow-sm cursor-pointer"
                      style={{ height: '56px' }}
                    >
                      {courses.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="flex-1 min-w-[150px]">
                    <label className="block text-base font-semibold text-slate-700 mb-2">Semester</label>
                    <select 
                      value={formData.semester} 
                      onChange={(e) => setFormData({...formData, semester: e.target.value})}
                      className="w-full px-4 text-base border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all shadow-sm cursor-pointer"
                      style={{ height: '56px' }}
                    >
                      {semesters.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="flex-1 min-w-[160px]">
                    <label className="block text-base font-semibold text-slate-700 mb-2">Date</label>
                    <input 
                      type="date" 
                      value={formData.date} 
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full px-4 text-base border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all shadow-sm cursor-pointer"
                      style={{ height: '56px' }}
                      required
                    />
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <label className="block text-base font-semibold text-slate-700 mb-2">Subject (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Anatomy"
                      value={formData.subject} 
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-4 text-base border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all shadow-sm"
                      style={{ height: '56px' }}
                    />
                  </div>
                  <div className="w-full md:w-auto pt-2 md:pt-0" style={{ margin: '8px 0', display: 'flex', alignItems: 'flex-end' }}>
                    <button 
                      type="submit" 
                      disabled={batchLoading} 
                      style={{ 
                        backgroundColor: '#ea580c', 
                        color: 'white', 
                        border: 'none', 
                        cursor: 'pointer',
                        padding: '14px 40px',
                        height: '56px',
                        borderRadius: '12px',
                        fontSize: '1.125rem',
                        fontWeight: 'bold',
                        margin: '0 8px'
                      }}
                      className="w-full md:w-auto transition-all flex justify-center items-center shadow-md hover:shadow-lg hover:-translate-y-1 hover:bg-orange-600 active:translate-y-0"
                    >
                      {batchLoading ? <div className="spinner h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'FETCH STUDENTS'}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {batchError && <div className="bg-red-50 text-red-600 rounded-lg mb-6 flex items-center gap-2" style={{ padding: '16px' }}><AlertCircle size={20}/> {batchError}</div>}

            {batchStudents.length > 0 && (
              <div className="batch-entry-card bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden" style={{ marginTop: '24px' }}>
                <div className="flex justify-between items-center border-b border-slate-100 bg-slate-50" style={{ padding: '16px 24px' }}>
                  <h3 className="font-semibold text-slate-800">Mark Attendance: {batchStudents.length} Students</h3>
                  <div className="flex gap-2">
                    <button onClick={() => markAll('present')} className="text-sm bg-emerald-100 text-emerald-700 rounded-md hover:bg-emerald-200 font-medium" style={{ padding: '8px 16px' }}>Mark All Present</button>
                    <button onClick={() => markAll('absent')} className="text-sm bg-rose-100 text-rose-700 rounded-md hover:bg-rose-200 font-medium" style={{ padding: '8px 16px' }}>Mark All Absent</button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white border-b border-slate-100">
                        <th className="font-semibold text-slate-600 text-sm" style={{ padding: '16px 24px' }}>Enrollment No.</th>
                        <th className="font-semibold text-slate-600 text-sm" style={{ padding: '16px 24px' }}>Student Name</th>
                        <th className="font-semibold text-slate-600 text-sm text-center" style={{ padding: '16px 24px' }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {batchStudents.map((student, idx) => (
                        <tr key={student.student} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                          <td className="font-medium text-slate-700" style={{ padding: '16px 24px' }}>{student.enrollment}</td>
                          <td className="font-medium text-slate-800" style={{ padding: '16px 24px' }}>{student.name}</td>
                          <td style={{ padding: '16px 24px' }}>
                            <div className="flex justify-center gap-2">
                              <label className={`cursor-pointer inline-flex items-center justify-center w-[90px] h-[40px] flex-shrink-0 rounded-full text-sm font-medium transition-all border ${student.status === 'present' ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm shadow-emerald-200' : 'bg-white text-slate-500 border-slate-200 hover:border-emerald-300 hover:text-emerald-600'}`}>
                                <input type="radio" className="hidden" name={`status-${student.student}`} checked={student.status === 'present'} onChange={() => handleStatusChange(student.student, 'present')} /> Present
                              </label>
                              <label className={`cursor-pointer inline-flex items-center justify-center w-[90px] h-[40px] flex-shrink-0 rounded-full text-sm font-medium transition-all border ${student.status === 'absent' ? 'bg-rose-500 text-white border-rose-500 shadow-sm shadow-rose-200' : 'bg-white text-slate-500 border-slate-200 hover:border-rose-300 hover:text-rose-600'}`}>
                                <input type="radio" className="hidden" name={`status-${student.student}`} checked={student.status === 'absent'} onChange={() => handleStatusChange(student.student, 'absent')} /> Absent
                              </label>
                              <label className={`cursor-pointer inline-flex items-center justify-center w-[90px] h-[40px] flex-shrink-0 rounded-full text-sm font-medium transition-all border ${student.status === 'leave' ? 'bg-amber-500 text-white border-amber-500 shadow-sm shadow-amber-200' : 'bg-white text-slate-500 border-slate-200 hover:border-amber-300 hover:text-amber-600'}`}>
                                <input type="radio" className="hidden" name={`status-${student.student}`} checked={student.status === 'leave'} onChange={() => handleStatusChange(student.student, 'leave')} /> Leave
                              </label>
                              <label className={`cursor-pointer inline-flex items-center justify-center w-[90px] h-[40px] flex-shrink-0 rounded-full text-sm font-medium transition-all border ${student.status === 'holiday' ? 'bg-blue-500 text-white border-blue-500 shadow-sm shadow-blue-200' : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300 hover:text-blue-600'}`}>
                                <input type="radio" className="hidden" name={`status-${student.student}`} checked={student.status === 'holiday'} onChange={() => handleStatusChange(student.student, 'holiday')} /> Holiday
                              </label>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 border-t border-slate-200 flex flex-wrap justify-between items-center gap-4" style={{ padding: '24px' }}>
                  <div className="flex-1 min-w-[200px] max-w-sm">
                    <input 
                      type="text"
                      placeholder="Faculty Name (Optional)"
                      value={formData.faculty}
                      onChange={(e) => setFormData({...formData, faculty: e.target.value})}
                      style={{ height: '56px', padding: '0 16px', fontSize: '1rem' }}
                      className="w-full border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none shadow-sm transition-all"
                    />
                  </div>
                  <button 
                    onClick={saveAttendance}
                    disabled={batchLoading}
                    style={{ 
                      backgroundColor: '#0f172a', 
                      color: 'white', 
                      border: 'none', 
                      cursor: batchLoading ? 'not-allowed' : 'pointer',
                      padding: '14px 40px',
                      height: '56px',
                      borderRadius: '12px',
                      fontSize: '1.125rem',
                      fontWeight: 'bold',
                      margin: '0'
                    }}
                    className="flex justify-center items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all disabled:opacity-50"
                  >
                    {batchLoading ? <div className="spinner h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><Save size={20} /> SAVE ATTENDANCE</>}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Attendance;
