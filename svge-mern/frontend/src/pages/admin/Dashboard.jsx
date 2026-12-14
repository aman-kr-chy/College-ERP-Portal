import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Users, Mail, Clock, AlertCircle, GraduationCap, BookOpen } from 'lucide-react';

const DashboardCard = ({ title, value, icon: Icon, colorClass, bgClass }) => (
  <div className="dashboard-card">
    <div className={`dashboard-card-icon-wrapper ${bgClass} ${colorClass}`}>
      <Icon size={24} />
    </div>
    <div className="dashboard-card-info">
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalStaff: 0,
    totalCourses: 0,
    totalContacts: 0,
  });
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentContacts, setRecentContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [studentsRes, staffRes, coursesRes, contactsRes] = await Promise.all([
          api.get('/students'), 
          api.get('/staff'),
          api.get('/courses'),
          api.get('/contacts'),
        ]);

        const students = studentsRes.data || [];
        const contacts = contactsRes.data || [];

        setStats({
          totalStudents: students.length,
          totalStaff: staffRes.data?.length || 0,
          totalCourses: coursesRes.data?.length || 0,
          totalContacts: contacts.length,
        });

        // Get recent 5
        setRecentStudents(students.slice(0, 5));
        setRecentContacts(contacts.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard Overview</h1>
      </div>

      <div className="dashboard-grid">
        <DashboardCard 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={Users} 
          colorClass="text-blue-600" 
          bgClass="bg-blue-100" 
        />
        <DashboardCard 
          title="Total Management" 
          value={stats.totalStaff} 
          icon={GraduationCap} 
          colorClass="text-green-600" 
          bgClass="bg-green-100" 
        />
        <DashboardCard 
          title="Total Courses" 
          value={stats.totalCourses} 
          icon={BookOpen} 
          colorClass="text-purple-600" 
          bgClass="bg-purple-100" 
        />
      </div>

      <div className="dashboard-tables-grid">
        {/* Recent Students Table */}
        <div className="dashboard-table-card">
          <div className="dashboard-table-header">
            <h3>Recent Students</h3>
          </div>
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map(student => (
                  <tr key={student._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 text-sm text-slate-900">{student.name}</td>
                    <td className="p-4 text-sm text-slate-600">{student.course}</td>
                    <td className="p-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {recentStudents.length === 0 && (
                  <tr><td colSpan="3" style={{ textAlign: 'center', color: '#64748b' }}>No students found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
