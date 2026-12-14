import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import StaffSidebar from '../components/StaffSidebar';
import { Menu } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import '../pages/admin/Admin.css';

const StaffLayout = () => {
  const { user } = useContext(AuthContext);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="admin-layout-container">
      <StaffSidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />
      
      <div className="admin-layout-content">
        {/* Mobile Topbar */}
        <div className="lg:hidden bg-white h-16 border-b flex items-center px-4 justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3 overflow-hidden pr-2">
            <img src="/logo.jpg" alt="Logo" className="w-12 h-12 rounded-full shrink-0 object-cover border border-slate-200" />
            <div className="flex flex-col overflow-hidden">
              <span className="font-bold text-slate-800 leading-tight truncate">{user?.name || 'Management'}</span>
              <span className="text-xs text-slate-500 font-medium tracking-wide truncate">{user?.profileId || 'Dashboard'}</span>
            </div>
          </div>
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-2 -mr-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StaffLayout;
