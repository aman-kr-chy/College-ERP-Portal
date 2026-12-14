import React, { useContext, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthContext } from './context/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppWidget from './components/WhatsAppWidget';

// Home stays eager: it is the landing page, so splitting it would only add a
// round trip before first paint. Everything else loads on demand, which keeps
// recharts, framer-motion and emoji-picker-react out of the initial bundle.
import Home from './pages/Home';

// Pulls in emoji-picker-react, which is far too heavy to ship on first paint.
const ChatbotWidget = lazy(() => import('./components/ChatbotWidget'));

// Public Pages
const Admission = lazy(() => import('./pages/Admission'));
const Contact = lazy(() => import('./pages/Contact'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const DirectorMessage = lazy(() => import('./pages/DirectorMessage'));
const VisionMission = lazy(() => import('./pages/VisionMission'));
const DRCCPage = lazy(() => import('./pages/DRCCPage'));
const Gallery = lazy(() => import('./pages/Gallery'));
const NursingPage = lazy(() => import('./pages/NursingPage'));
const ManagementPage = lazy(() => import('./pages/ManagementPage'));
const DiplomaPage = lazy(() => import('./pages/DiplomaPage'));
const ParamedicalPage = lazy(() => import('./pages/ParamedicalPage'));
const NursingSyllabus = lazy(() => import('./pages/NursingSyllabus'));
const ManagementSyllabus = lazy(() => import('./pages/ManagementSyllabus'));
const DiplomaSyllabus = lazy(() => import('./pages/DiplomaSyllabus'));
const ParamedicalSyllabus = lazy(() => import('./pages/ParamedicalSyllabus'));
const StudentVerification = lazy(() => import('./pages/StudentVerification'));
const MarksheetVerification = lazy(() => import('./pages/MarksheetVerification'));

// Admin Pages
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const Students = lazy(() => import('./pages/admin/Students'));
const Staff = lazy(() => import('./pages/admin/Staff'));
const Courses = lazy(() => import('./pages/admin/Courses'));
const Contacts = lazy(() => import('./pages/admin/Contacts'));
const Admissions = lazy(() => import('./pages/admin/Admissions'));
const Fees = lazy(() => import('./pages/admin/Fees'));
const Notices = lazy(() => import('./pages/admin/Notices'));
const Subjects = lazy(() => import('./pages/admin/Subjects'));
const Attendance = lazy(() => import('./pages/admin/Attendance'));
const ComingSoon = lazy(() => import('./pages/admin/ComingSoon'));
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const StaffLayout = lazy(() => import('./layouts/StaffLayout'));

// Student Pages
const StudentLayout = lazy(() => import('./layouts/StudentLayout'));
const StudentDashboard = lazy(() => import('./pages/student/StudentDashboard'));
const StudentAttendance = lazy(() => import('./pages/student/Attendance'));

// Shown only while an on-demand route chunk is downloading. Kept deliberately
// plain so it never competes with the page that is about to replace it.
const RouteFallback = () => (
  <div style={{ minHeight: '60vh' }} aria-busy="true" aria-live="polite" />
);

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw', backgroundColor: '#f8fafc' }}>
        <div style={{ width: '50px', height: '50px', border: '5px solid #e2e8f0', borderTop: '5px solid #0891b2', borderRadius: '50%', animation: 'spin 1s linear infinite' }}>
          <style>
            {`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />; // Fallback to login
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to their respective dashboards based on role
    if (user?.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (user?.role === 'staff') return <Navigate to="/staff/dashboard" replace />;
    if (user?.role === 'student') return <Navigate to="/student/dashboard" replace />;
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <ToastContainer position="top-right" autoClose={3000} />
        <WhatsAppWidget />
        <Suspense fallback={null}>
          <ChatbotWidget />
        </Suspense>
        <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/director-message" element={<DirectorMessage />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/nursing" element={<NursingPage />} />
          <Route path="/management" element={<ManagementPage />} />
          <Route path="/diploma" element={<DiplomaPage />} />
          <Route path="/paramedical" element={<ParamedicalPage />} />
          <Route path="/drcc" element={<DRCCPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/syllabus/nursing" element={<NursingSyllabus />} />
          <Route path="/syllabus/management" element={<ManagementSyllabus />} />
          <Route path="/syllabus/diploma" element={<DiplomaSyllabus />} />
          <Route path="/syllabus/paramedical" element={<ParamedicalSyllabus />} />
          <Route path="/student-verification" element={<StudentVerification />} />
          <Route path="/marksheet-verification" element={<MarksheetVerification />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Routes with Layout */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="staff" element={<Staff />} />
            <Route path="courses" element={<Courses />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="results" element={<ComingSoon />} />
            <Route path="fees" element={<Fees />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="notices" element={<Notices />} />
            <Route path="inquiries" element={<ComingSoon />} />
            <Route path="reports" element={<ComingSoon />} />
            <Route path="settings" element={<ComingSoon />} />
          </Route>

          {/* Staff Routes with Layout */}
          <Route 
            path="/staff" 
            element={
              <ProtectedRoute allowedRoles={['staff']}>
                <StaffLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="staff" element={<Staff />} />
            <Route path="courses" element={<Courses />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="results" element={<ComingSoon />} />
            <Route path="fees" element={<Fees />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="inquiries" element={<ComingSoon />} />
            <Route path="reports" element={<ComingSoon />} />
            <Route path="settings" element={<ComingSoon />} />
          </Route>

          {/* Student Routes with Layout */}
          <Route 
            path="/student" 
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="attendance" element={<StudentAttendance />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
