import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  Download, 
  LogOut,
  CheckSquare
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const StudentSidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const { logout } = useContext(AuthContext);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
    { name: 'Attendance', icon: CheckSquare, path: '/student/attendance' },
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
        <div className="flex items-center justify-center h-20 border-b border-slate-700">
          <img src="/logo.jpg" alt="Logo" className={`w-16 h-16 rounded-full bg-white p-1 object-cover shadow-md ${!isMobileOpen ? 'md:mr-0 lg:mr-3' : 'mr-3'}`} />
          <h1 className={`text-xl font-bold tracking-wider ${!isMobileOpen ? 'md:hidden lg:block' : ''}`}>Student Portal</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-thin scrollbar-thumb-slate-700">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive }) =>
                  `admin-sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={20} />
                <span className={`${!isMobileOpen ? 'md:hidden lg:block' : ''}`} style={{ fontWeight: 500, fontSize: '1rem' }}>{item.name}</span>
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
            style={{ padding: '0.75rem 1.25rem', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: 500 }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <LogOut size={20} />
            <span className={`${!isMobileOpen ? 'md:hidden lg:block' : ''}`}>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default StudentSidebar;
