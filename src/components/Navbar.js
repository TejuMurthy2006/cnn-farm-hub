import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../logo.jpeg';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function playClick() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.setValueAtTime(800, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);
      g.gain.setValueAtTime(0.3, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      o.start(ctx.currentTime);
      o.stop(ctx.currentTime + 0.15);
    } catch(e) {}
  }

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,40,10,0.97)',
      borderBottom: '1px solid #2d6a2d',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 32px'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
        <img src={logo} alt="CNN Farm Hub" style={{
          height: 52, width: 'auto',
          borderRadius: '50%',
          boxShadow: '0 0 20px rgba(92,184,92,0.6)',
          animation: 'pulse-logo 2s infinite'
        }} />
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>CNN Farm Hub</h1>
          <p style={{ fontSize: 11, color: '#8bc34a' }}>Fresh from Our Farm</p>
        </div>
      </Link>

      <div className="hidden md:flex" style={{ gap: 28 }}>
        {links.map(item => (
          <Link key={item.label} to={item.path}
            onClick={playClick}
            style={{ color: '#ccc', textDecoration: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
            onMouseEnter={e => e.target.style.color='#8bc34a'}
            onMouseLeave={e => e.target.style.color='#ccc'}
          >{item.label}</Link>
        ))}
      </div>

      <a href="https://wa.me/918618854283?text=Hi I want to order from CNN Farm Hub"
        target="_blank" rel="noreferrer"
        onClick={playClick}
        style={{
          background: 'linear-gradient(135deg,#25d366,#128c7e)',
          color: '#fff', padding: '10px 20px',
          borderRadius: 25, fontWeight: 700, fontSize: 13,
          textDecoration: 'none',
          boxShadow: '0 4px 15px rgba(37,211,102,0.4)'
        }}>
        📱 Order on WhatsApp
      </a>

      <button onClick={() => { setIsOpen(!isOpen); playClick(); }}
        style={{ background: 'none', border: 'none', color: '#fff', fontSize: 24, cursor: 'pointer' }}
        className="md:hidden">☰</button>

      {isOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: '#0a2a0a', padding: '16px 32px',
          display: 'flex', flexDirection: 'column', gap: 12,
          borderBottom: '1px solid #2d6a2d'
        }}>
          {links.map(item => (
            <Link key={item.label} to={item.path}
              onClick={() => { setIsOpen(false); playClick(); }}
              style={{ color: '#ccc', textDecoration: 'none', fontSize: 15 }}
            >{item.label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;