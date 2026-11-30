import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#eaf6ef', padding: '1rem' }}>
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '2.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '2.5rem' }}>🌱</span>
          <h1 style={{ fontSize: '1.5rem', color: '#107c41', margin: '0.5rem 0' }}>AgriSentry</h1>
          <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>Farmer Portal - Plant Disease Detection</p>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
