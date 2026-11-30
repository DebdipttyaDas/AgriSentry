import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

const MainLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('agrisentry_token');
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      {/* Top Navigation */}
      <header style={{ backgroundColor: '#107c41', color: '#fff', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.5rem' }}>🌱</span>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>AgriSentry - Farmer Portal</h2>
        </div>
        <nav style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
          <Link to="/diagnosis/new" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Diagnosis</Link>
          <Link to="/farm" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>My Farm</Link>
          <Link to="/learn" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Learn & Support</Link>
          <Link to="/profile" style={{ color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Profile</Link>
          <button onClick={handleLogout} style={{ background: '#0b532b', border: '1px solid #fff', color: '#fff', borderRadius: '4px', padding: '0.4rem 0.8rem', cursor: 'pointer' }}>
            Logout
          </button>
        </nav>
      </header>

      {/* Main Body */}
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: '#e9f5ee', borderTop: '1px solid #d1e7dd', textAlign: 'center', padding: '1rem', color: '#555', fontSize: '0.9rem' }}>
        AgriSentry &copy; 2026. Empowering Farmers with AI Plant Disease Diagnostics.
      </footer>
    </div>
  );
};

export default MainLayout;
