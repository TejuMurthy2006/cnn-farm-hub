import React from 'react';
import logo from '../logo.jpeg';

function Footer() {
  return (
    <footer style={{
      background: '#040a04',
      borderTop: '1px solid #1a3a1a',
      padding: '32px 20px',
      textAlign: 'center'
    }}>
      <img src={logo} alt="CNN Farm Hub" style={{ height: 60, borderRadius: '50%', marginBottom: 12, boxShadow: '0 0 20px rgba(92,184,92,0.4)' }} />
      <h3 style={{ fontSize: 20, fontWeight: 900, color: '#8bc34a', marginBottom: 6 }}>CNN Farm Hub</h3>
      <p style={{ fontSize: 13, color: '#555' }}>Fresh from Our Farm • EST. 2026 • 100% Pure Organic</p>
      <p style={{ fontSize: 13, color: '#444', marginTop: 8 }}>© 2026 CNN Farm Hub. All rights reserved.</p>
    </footer>
  );
}

export default Footer;