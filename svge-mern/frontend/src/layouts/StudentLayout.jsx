import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import StudentSidebar from '../components/StudentSidebar';
import { Menu } from 'lucide-react';
import '../pages/admin/Admin.css'; // Reuse basic dashboard layouts

const StudentLayout = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="admin-layout-container">
      <StudentSidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />
      
      <div className="admin-layout-content">
        {/* Mobile Topbar */}
        <div className="lg:hidden bg-white h-16 border-b flex items-center px-4 justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <img src="/logo.jpg" alt="Logo" className="w-10 h-10 rounded-full" />
            <span className="font-bold text-slate-800">Student Portal</span>
          </div>
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-2 -mr-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Page Content */}
        <main className="admin-main overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
