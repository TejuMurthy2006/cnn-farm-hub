import React from 'react';
import farmImg from '../farm.jpg';

const PHONE = '918618854283';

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

const values = [
  { icon: "🌱", title: "100% Organic", desc: "No chemicals, no hormones. Only natural farming methods passed down through generations." },
  { icon: "🐄", title: "Happy Cows", desc: "Our cows roam freely, eat fresh grass and are treated with love and care every single day." },
  { icon: "🚚", title: "Daily Fresh", desc: "Milk is collected fresh every morning and delivered to your door within 3 hours." },
  { icon: "👨‍🌾", title: "Family Farm", desc: "Three generations of farming tradition. We put our heart and soul into every product." },
];

const team = [
  { name: "Narasimha Murthy", role: "Founder & Farm Owner", emoji: "👨‍🌾" },
  { name: "Farm Team", role: "Daily Operations", emoji: "🧑‍🤝‍🧑" },
  { name: "Delivery Team", role: "Fresh Daily Delivery", emoji: "🚚" },
];

function About() {
  return (
    <div style={{ background: '#0a1a0a', minHeight: '100vh', fontFamily: "'Segoe UI', sans-serif" }}>

      <section style={{
        background: 'linear-gradient(135deg,#0a2a0a,#1a3a00)',
        padding: '60px 20px', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: 'clamp(32px,6vw,52px)', fontWeight: 900, color: '#fff', marginBottom: 12 }}>
          About <span style={{ color: '#ffd700' }}>Us</span>
        </h1>
        <p style={{ color: '#888', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
          A family farm built on love, tradition and the purest dairy products
        </p>
      </section>

      <section style={{ padding: '80px 20px', background: '#060f06' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 48, alignItems: 'center' }}>
          <div>
            <img src={farmImg} alt="CNN Farm Hub" style={{ width: '100%', borderRadius: 24, border: '2px solid #2d6a2d', boxShadow: '0 0 40px rgba(92,184,92,0.3)' }} />
          </div>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(255,215,0,0.15)', border: '1px solid #ffd700', color: '#ffd700', padding: '6px 20px', borderRadius: 20, fontSize: 12, fontWeight: 700, marginBottom: 20 }}>
              EST. 2026
            </div>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: '#fff', marginBottom: 16 }}>
              Our <span style={{ color: '#8bc34a' }}>Farm Story</span>
            </h2>
            <p style={{ color: '#888', fontSize: 15, lineHeight: 1.8, marginBottom: 16 }}>
              CNN Farm Hub was born from a simple dream — to bring the purest, freshest dairy products from our village farm directly to your family's table.
            </p>
            <p style={{ color: '#888', fontSize: 15, lineHeight: 1.8, marginBottom: 24 }}>
              Our cows are raised with love, fed natural grass, and live free-range lives. No artificial hormones, no preservatives — just pure, honest dairy the way nature intended.
            </p>
            <a href={"https://wa.me/" + PHONE + "?text=Hi I want to know more about CNN Farm Hub"}
              target="_blank" rel="noreferrer" onClick={playClick}
              style={{
                background: 'linear-gradient(135deg,#5cb85c,#3d8b3d)',
                color: '#fff', padding: '14px 32px',
                borderRadius: 50, fontSize: 15, fontWeight: 700, textDecoration: 'none',
                boxShadow: '0 6px 25px rgba(92,184,92,0.4)'
              }}>📱 Talk to Us</a>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 20px', background: '#0a1a0a' }}>
        <h2 style={{ fontSize: 32, fontWeight: 900, color: '#fff', textAlign: 'center', marginBottom: 48 }}>
          Our <span style={{ color: '#ffd700' }}>Values</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 24, maxWidth: 1000, margin: '0 auto' }}>
          {values.map(v => (
            <div key={v.title} style={{
              background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
              border: '1px solid #2d6a2d', borderRadius: 20, padding: 28,
              textAlign: 'center', transition: 'all 0.3s'
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='#8bc34a'; e.currentTarget.style.transform='translateY(-5px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='#2d6a2d'; e.currentTarget.style.transform='translateY(0)'; }}
            >
              <div style={{ fontSize: 40, marginBottom: 16 }}>{v.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#8bc34a', marginBottom: 10 }}>{v.title}</h3>
              <p style={{ fontSize: 13, color: '#888', lineHeight: 1.6 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'linear-gradient(135deg,#0d2a00,#1a3a00)', padding: '60px 20px' }}>
        <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 800, margin: '0 auto' }}>
          {[
            { num: '50+', label: 'Happy Cows' },
            { num: '200+', label: 'Families Served' },
            { num: '3+', label: 'Years Farming' },
            { num: '100%', label: 'Organic' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, fontWeight: 900, color: '#ffd700', textShadow: '0 0 30px rgba(255,215,0,0.5)' }}>{s.num}</div>
              <div style={{ fontSize: 14, color: '#8bc34a', fontWeight: 600, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 20px', background: '#060f06' }}>
        <h2 style={{ fontSize: 32, fontWeight: 900, color: '#fff', textAlign: 'center', marginBottom: 48 }}>
          Meet the <span style={{ color: '#8bc34a' }}>Team</span>
        </h2>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          {team.map(t => (
            <div key={t.name} style={{
              background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
              border: '1px solid #2d6a2d', borderRadius: 20, padding: '32px 40px',
              textAlign: 'center', minWidth: 200
            }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>{t.emoji}</div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{t.name}</h3>
              <p style={{ fontSize: 13, color: '#8bc34a' }}>{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '60px 20px', background: '#0a1a0a', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 16 }}>
          Watch Our <span style={{ color: '#ffd700' }}>Farm Tour</span>
        </h2>
        <p style={{ color: '#888', marginBottom: 32 }}>See how we care for our cows and make your daily dairy</p>
        <div style={{ maxWidth: 700, margin: '0 auto', borderRadius: 20, overflow: 'hidden', border: '2px solid #2d6a2d', boxShadow: '0 0 40px rgba(92,184,92,0.2)' }}>
          <iframe
            width="100%" height="400"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="CNN Farm Hub Tour"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <p style={{ color: '#555', fontSize: 12, marginTop: 12 }}>Replace the YouTube link with your actual farm video</p>
      </section>

    </div>
  );
}

export default About;