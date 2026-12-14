import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  ClipboardCheck, 
  FileText, 
  CreditCard, 
  UserPlus, 
  LogOut 
} from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const StaffSidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const { user, logout } = useContext(AuthContext);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/staff/dashboard' },
    { name: 'Students', icon: Users, path: '/staff/students' },
    { name: 'Courses', icon: BookOpen, path: '/staff/courses' },
    { name: 'Subjects', icon: FileText, path: '/staff/subjects' },
    { name: 'Attendance', icon: ClipboardCheck, path: '/staff/attendance' },
    { name: 'Results', icon: FileText, path: '/staff/results' },
    { name: 'Fees', icon: CreditCard, path: '/staff/fees' },
    { name: 'Admissions', icon: UserPlus, path: '/staff/admissions' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full bg-slate-900 text-white z-50 transform transition-all duration-300 ease-in-out flex flex-col ${isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 md:translate-x-0 md:w-20 lg:w-64'}`}>
        {/* Logo Area */}
        <div className={`flex items-center h-20 border-b border-slate-700 overflow-hidden transition-all ${isMobileOpen ? 'px-5 gap-3' : 'justify-center lg:justify-start lg:px-5 lg:gap-3'}`}>
          <img src="/logo.jpg" alt="Logo" className="w-14 h-14 rounded-full bg-white p-0.5 object-cover shadow-md shrink-0" />
          <div className={`flex flex-col overflow-hidden ${isMobileOpen ? 'flex' : 'hidden lg:flex'}`}>
            <h1 className="text-[15px] font-bold text-white truncate leading-snug" title={user?.name || 'Management'}>{user?.name || 'Management'}</h1>
            <span className="text-[11px] text-slate-400 font-medium tracking-widest truncate uppercase mt-0.5">{user?.profileId || 'Dashboard'}</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-thin scrollbar-thumb-slate-700">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileOpen(false)} // Close on mobile click
                className={({ isActive }) =>
                  `admin-sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={20} />
                <span className={`font-medium text-sm ${!isMobileOpen ? 'md:hidden lg:block' : ''}`}>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Logout Area */}
        <div className="px-3 py-4 border-t border-slate-700">
          <button
            onClick={() => {
              logout();
              setIsMobileOpen(false);
            }}
            className="flex items-center gap-3 w-full text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            style={{ padding: '0.75rem 1.25rem' }}
          >
            <LogOut size={20} />
            <span className={`font-medium ${!isMobileOpen ? 'md:hidden lg:block' : ''}`}>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default StaffSidebar;
