import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiCalendar, FiClock, FiBookOpen, FiUserCheck, FiUserX, 
  FiAlertTriangle, FiDownload, FiFilter, FiActivity, FiChevronLeft, FiChevronRight 
} from 'react-icons/fi';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import api from '../../api/axios';
import './Attendance.css';
import downloadUrl from '../../api/downloadUrl';

const StudentAttendance = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('monthly'); // monthly, yearly, subject, calendar
  
  // Calendar state
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);
  
  // Student context
  const [student, setStudent] = useState({
    _id: "fake-id", // The backend currently relies on a real student ID, but since we have no auth, we'll try to fetch a generic student or use a hardcoded one for UI demo.
    name: "Alex Carter",
    enrollment: "BIHMS-2024-001",
    course: "B.Sc. Nursing",
    semester: "Semester 4",
    section: "A"
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch the logged-in student's profile
      const stdRes = await api.get('/students/me');
      const activeStudent = stdRes.data;
      
      if (activeStudent) {
        setStudent(prev => ({
          ...prev,
          name: activeStudent.name,
          enrollment: activeStudent.studentId,
          course: activeStudent.course,
          semester: activeStudent.semester || 'N/A',
          section: activeStudent.section || 'N/A',
          photo: activeStudent.photo,
          _id: activeStudent._id
        }));
        
        const res = await api.get(`/attendance/student-dashboard/${activeStudent._id}`);
        setData(res.data);
      } else {
        // Fallback empty data if no students exist
        setData({
          summary: { totalClasses: 0, present: 0, absent: 0, leave: 0, medicalLeave: 0, overallPercentage: 0 },
          subjectWise: [],
          calendar: [],
          recent: [],
          trendGraph: []
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (percentage) => {
    if (percentage >= 90) return 'text-emerald-500';
    if (percentage >= 75) return 'text-blue-500';
    if (percentage >= 60) return 'text-amber-500';
    return 'text-red-500';
  };

  const getStatusText = (percentage) => {
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 75) return 'Good';
    if (percentage >= 60) return 'Warning';
    return 'Low';
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i));
    return days;
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const getDayStatus = (dateObj) => {
    if (!dateObj || !data || !data.calendar) return null;
    const dateStr = dateObj.toDateString();
    const dayRecords = data.calendar.filter(r => new Date(r.date).toDateString() === dateStr);
    
    if (dayRecords.length === 0) return 'none'; 
    if (dayRecords.some(r => r.status === 'holiday')) return 'holiday';
    if (dayRecords.some(r => r.status === 'leave')) return 'leave';
    
    const presentCount = dayRecords.filter(r => r.status === 'present').length;
    return presentCount >= (dayRecords.length / 2) ? 'present' : 'absent';
  };

  const getDayRecords = (dateObj) => {
    if (!dateObj || !data || !data.calendar) return [];
    const dateStr = dateObj.toDateString();
    return data.calendar.filter(r => new Date(r.date).toDateString() === dateStr);
  };

  if (loading) {
    return (
      <div className="student-dashboard-content flex-center">
        <div className="spinner-large"></div>
      </div>
    );
  }

  const { summary, subjectWise, recent, trendGraph } = data;
  const pieColors = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6'];
  const pieData = [
    { name: 'Present', value: summary.present },
    { name: 'Absent', value: summary.absent },
    { name: 'Leave', value: summary.leave - summary.medicalLeave },
    { name: 'Medical', value: summary.medicalLeave }
  ];

  return (
    <div className="student-dashboard-content student-attendance-module">
      
      {/* HEADER SECTION */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-glass-card profile-header"
      >
        <div className="profile-info-group">
          <div className="profile-avatar-large" style={{ overflow: 'hidden', padding: student.photo ? 0 : undefined }}>
            {student.photo ? (
              <img 
                src={student.photo.startsWith('http') ? student.photo : `${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '')}${student.photo}`} 
                alt="Profile" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            ) : (
              student.name.charAt(0)
            )}
          </div>
          <div className="profile-details">
            <h2>{student.name}</h2>
            <div className="profile-badges">
              <span className="badge badge-primary">{student.enrollment}</span>
              <span className="badge badge-secondary">{student.course}</span>
              <span className="badge badge-outline">{student.semester} - Sec {student.section}</span>
            </div>
          </div>
        </div>
        
        <div className="profile-status-group">
          <div className="circular-progress-container">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path className="circle-bg"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path className={`circle ${summary.overallPercentage >= 75 ? 'circle-good' : 'circle-bad'}`}
                strokeDasharray={`${summary.overallPercentage}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">{summary.overallPercentage}%</text>
            </svg>
          </div>
          <div className="status-text-block">
            <h4>Overall Status</h4>
            <span className={`status-label ${getStatusColor(summary.overallPercentage)}`}>
              {getStatusText(summary.overallPercentage)}
            </span>
          </div>
        </div>
      </motion.div>

      {/* LOW ATTENDANCE ALERT */}
      <AnimatePresence>
        {summary.overallPercentage < 75 && summary.totalClasses > 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="alert-card alert-danger"
          >
            <FiAlertTriangle className="alert-icon" />
            <div>
              <h4 className="alert-title">⚠ Low Attendance Warning</h4>
              <p className="alert-desc">Your attendance is below the 75% minimum requirement. Please attend more classes to avoid academic penalties.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUMMARY METRICS CARDS */}
      <div className="metrics-grid">
        <MetricCard title="Total Classes" value={summary.totalClasses} icon={<FiBookOpen />} color="indigo" delay={0.1} />
        <MetricCard title="Present" value={summary.present} icon={<FiUserCheck />} color="emerald" delay={0.2} />
        <MetricCard title="Absent" value={summary.absent} icon={<FiUserX />} color="rose" delay={0.3} />
        <MetricCard title="Leave" value={summary.leave} icon={<FiCalendar />} color="amber" delay={0.4} />
        <MetricCard title="Medical Leave" value={summary.medicalLeave} icon={<FiActivity />} color="blue" delay={0.5} />
        <MetricCard 
          title="Percentage" 
          value={`${summary.overallPercentage}%`} 
          icon={<TrendingUpIcon />} 
          color={summary.overallPercentage >= 75 ? 'emerald' : 'rose'} 
          delay={0.6} 
        />
      </div>

      {/* MAIN CONTENT TABS */}
      <div className="tabs-container premium-glass-card">
        <div className="tabs-header">
          <button className={`tab-btn ${activeTab === 'monthly' ? 'active' : ''}`} onClick={() => setActiveTab('monthly')}>Monthly / Yearly Trends</button>
          <button className={`tab-btn ${activeTab === 'subject' ? 'active' : ''}`} onClick={() => setActiveTab('subject')}>Subject-wise</button>
          <button className={`tab-btn ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => setActiveTab('calendar')}>Calendar View</button>
          <button className={`tab-btn ${activeTab === 'recent' ? 'active' : ''}`} onClick={() => setActiveTab('recent')}>Recent History</button>
        </div>
        
        <div className="tab-content">
          {activeTab === 'monthly' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="trend-tab-content">
              <div className="charts-grid">
                
                {/* AREA CHART */}
                <div className="chart-card">
                  <h3>Yearly Attendance Trend</h3>
                  <div className="chart-wrapper">
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={trendGraph} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis tickFormatter={(t) => `${t}%`} stroke="#94a3b8" />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                        <Area type="monotone" dataKey="percentage" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorArea)" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* PIE CHART */}
                <div className="chart-card">
                  <h3>Attendance Distribution</h3>
                  <div className="chart-wrapper flex-center">
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%" cy="50%"
                          innerRadius={80}
                          outerRadius={110}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'subject' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="subject-tab-content">
              
              <div className="chart-card mb-6">
                <h3>Subject-wise Comparison</h3>
                <div className="chart-wrapper">
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={subjectWise} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="subject" stroke="#94a3b8" />
                      <YAxis tickFormatter={(t) => `${t}%`} stroke="#94a3b8" />
                      <Tooltip cursor={{fill: 'rgba(241, 245, 249, 0.4)'}} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                      <Bar dataKey="percentage" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="premium-table-container">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Faculty</th>
                      <th>Classes Held</th>
                      <th>Present</th>
                      <th>Absent</th>
                      <th>Attendance %</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectWise.length === 0 ? (
                      <tr><td colSpan="7" className="text-center py-6 text-slate-500">No subject data found</td></tr>
                    ) : subjectWise.map((sub, idx) => (
                      <motion.tr 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={idx}
                      >
                        <td className="font-semibold text-slate-800">{sub.subject}</td>
                        <td className="text-slate-600">{sub.faculty}</td>
                        <td>{sub.total}</td>
                        <td><span className="text-emerald-600 font-medium">{sub.present}</span></td>
                        <td><span className="text-rose-600 font-medium">{sub.absent}</span></td>
                        <td>
                          <div className="progress-bar-wrapper">
                            <div className="progress-bar-bg">
                              <div className={`progress-bar-fill ${sub.percentage >= 75 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${sub.percentage}%` }}></div>
                            </div>
                            <span className="progress-text">{sub.percentage}%</span>
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge ${sub.percentage >= 75 ? 'badge-good' : 'badge-bad'}`}>
                            {getStatusText(sub.percentage)}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'calendar' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="calendar-tab-content">
              <div className="calendar-container premium-glass-card border border-slate-200">
                
                <div className="calendar-header">
                  <button onClick={prevMonth} className="calendar-nav-btn"><FiChevronLeft size={24} /></button>
                  <h3 className="calendar-title">
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </h3>
                  <button onClick={nextMonth} className="calendar-nav-btn"><FiChevronRight size={24} /></button>
                </div>

                <div className="calendar-legend">
                  <span className="legend-item"><div className="legend-color bg-emerald-500"></div> Present</span>
                  <span className="legend-item"><div className="legend-color bg-rose-500"></div> Absent</span>
                  <span className="legend-item"><div className="legend-color bg-amber-500"></div> Leave/Holiday</span>
                </div>

                <div className="calendar-grid">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="calendar-day-header">{day}</div>
                  ))}
                  
                  {getDaysInMonth(currentDate).map((date, idx) => {
                    if (!date) return <div key={`empty-${idx}`} className="calendar-day empty"></div>;
                    
                    const status = getDayStatus(date);
                    const isSelected = selectedDay && date.toDateString() === selectedDay.toDateString();
                    const isToday = new Date().toDateString() === date.toDateString();
                    
                    return (
                      <div 
                        key={idx} 
                        onClick={() => status !== 'none' && setSelectedDay(date)}
                        className={`calendar-day status-${status} ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${status !== 'none' ? 'clickable' : ''}`}
                      >
                        <span className="day-number">{date.getDate()}</span>
                        {status !== 'none' && <div className={`status-dot bg-${status === 'present' ? 'emerald' : status === 'absent' ? 'rose' : 'amber'}-500`}></div>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence>
                {selectedDay && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="selected-day-details mt-6 overflow-hidden"
                  >
                    <div className="premium-glass-card p-6 border border-slate-200">
                      <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                        <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                          <FiCalendar className="text-indigo-500"/>
                          Details for {selectedDay.toLocaleDateString('default', { weekday: 'long', month: 'short', day: 'numeric' })}
                        </h4>
                        <button onClick={() => setSelectedDay(null)} className="text-slate-400 hover:text-rose-500 transition-colors">
                          <FiUserX size={20} />
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        {getDayRecords(selectedDay).map((rec, i) => (
                          <div key={i} className="flex justify-between items-center p-4 bg-slate-50/80 rounded-xl border border-slate-200 shadow-sm">
                            <div>
                              <p className="font-semibold text-slate-800 text-lg">{rec.subject || 'General'}</p>
                              <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1"><FiClock size={14}/> {rec.time || '10:00 AM'} • {rec.faculty || 'N/A'}</p>
                            </div>
                            <span className={`pill ${rec.status === 'present' ? 'pill-green' : rec.status === 'absent' ? 'pill-red' : 'pill-yellow'} px-4 py-1.5 text-sm font-bold shadow-sm`}>
                              {rec.status.toUpperCase()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {activeTab === 'recent' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="recent-tab-content">
              <div className="flex justify-between items-center mb-6">
                <h3>Recent Classes</h3>
                <button className="btn-export" onClick={() => window.open(downloadUrl(`/attendance/student-dashboard/${student._id}/report`), '_blank')}>
                  <FiDownload /> Download PDF
                </button>
              </div>
              <div className="premium-table-container">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Subject</th>
                      <th>Faculty</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.length === 0 ? (
                      <tr><td colSpan="5" className="text-center py-6 text-slate-500">No recent classes found</td></tr>
                    ) : recent.map((rec, idx) => (
                      <motion.tr 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={rec._id || idx}
                      >
                        <td>{new Date(rec.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric'})}</td>
                        <td><FiClock className="inline mr-1 text-slate-400"/> {rec.time || '10:00 AM'}</td>
                        <td className="font-medium text-slate-700">{rec.subject || 'General'}</td>
                        <td className="text-slate-500">{rec.faculty || 'N/A'}</td>
                        <td>
                          <span className={`pill ${rec.status === 'present' ? 'pill-green' : rec.status === 'absent' ? 'pill-red' : 'pill-yellow'}`}>
                            {rec.status.toUpperCase()}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, icon, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className={`metric-card metric-${color}`}
  >
    <div className={`metric-icon-box bg-${color}-100 text-${color}-600`}>
      {icon}
    </div>
    <div className="metric-info">
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  </motion.div>
);

const TrendingUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);

export default StudentAttendance;
