import React from 'react';
import { Construction } from 'lucide-react';

const ComingSoon = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Coming Soon</h1>
      </div>
      <div className="dashboard-table-card" style={{ marginTop: '1.5rem', padding: '4rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <Construction size={64} style={{ color: '#94a3b8' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#334155', margin: 0 }}>Under Construction</h2>
        <p style={{ color: '#64748b', maxWidth: '400px' }}>This module is currently being developed and will be available in a future update.</p>
      </div>
    </div>
  );
};

export default ComingSoon;
