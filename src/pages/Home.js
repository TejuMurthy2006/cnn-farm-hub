import React, { useEffect, useRef } from 'react';
import farmImage from '../farm.jpg';

const products = [
  { id: 1, name: "Fresh Cow Milk", price: "₹60/litre", emoji: "🥛", desc: "Pure, fresh cow milk delivered daily from our village farm." },
  { id: 2, name: "Pure Desi Ghee", price: "₹850/500g", emoji: "🫙", desc: "Hand-churned desi ghee made from fresh village cream." },
  { id: 3, name: "Fresh Curd", price: "₹50/500g", emoji: "🍶", desc: "Thick, creamy curd set fresh every single morning." },
  { id: 4, name: "Fresh Paneer", price: "₹120/250g", emoji: "🧀", desc: "Soft homemade paneer from pure farm milk, made daily." },
  { id: 5, name: "Buttermilk", price: "₹20/500ml", emoji: "🥤", desc: "Refreshing natural buttermilk, perfect for hot summer days." },
  { id: 6, name: "White Butter", price: "₹180/250g", emoji: "🧈", desc: "Natural white butter made fresh from pure farm cream." },
];

const storyItems = [
  { icon: "🌅", title: "Every Morning", text: "Our day starts at 5 AM. Fresh dew on the grass, cows ready for milking." },
  { icon: "🐄", title: "Happy Cows", text: "50+ cows raised with love, fed natural grass and no hormones ever." },
  { icon: "🥛", title: "Pure Milking", text: "Hygienic milking process. Only gentle care, no harmful machines." },
  { icon: "🌿", title: "Organic Feed", text: "Our cows eat only green grass and natural feed from our own farm." },
  { icon: "🚚", title: "Fresh Delivery", text: "Milk collected, packed and delivered to your door within 3 hours." },
  { icon: "👨‍🌾", title: "Family Farm", text: "Three generations of farming tradition. Pure love in every drop." },
  { icon: "🏆", title: "200+ Families", text: "Over 200 happy families trust CNN Farm Hub for their daily dairy." },
  { icon: "🌾", title: "Village Roots", text: "Deep village roots, modern delivery. Best of both worlds for you." },
];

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

function Home() {
  const statsRef = useRef(null);
  const animated = useRef(false);

  function animateCount(el, target, suffix = '') {
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      if (el) el.textContent = current + suffix;
      if (current >= target) clearInterval(timer);
    }, 30);
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          animateCount(document.getElementById('s1'), 50, '+');
          animateCount(document.getElementById('s2'), 200, '+');
          animateCount(document.getElementById('s3'), 3, '+');
          animateCount(document.getElementById('s4'), 100, '%');
        }
      });
    }, { threshold: 0.3 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      const r = document.createElement('div');
      r.className = 'ripple';
      const size = 60;
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - size/2}px;top:${e.clientY - size/2}px;position:fixed;`;
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 600);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#0a1a0a' }}>

      {/* HERO */}
      <section id="home" style={{
        minHeight: '90vh', background: 'linear-gradient(135deg,#0a2a0a 0%,#0d3d0d 40%,#1a1a00 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '60px 20px', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(92,184,92,0.15) 0%,transparent 70%)',
          animation: 'glow-pulse 3s infinite'
        }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: 800 }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(255,215,0,0.15)',
            border: '1px solid #ffd700',
            color: '#ffd700', padding: '6px 20px', borderRadius: 20,
            fontSize: 12, fontWeight: 700, letterSpacing: 2,
            marginBottom: 24,
            boxShadow: '0 0 20px rgba(255,215,0,0.3)'
          }}>⭐ EST. 2026 • 100% PURE ORGANIC</div>

          <h1 style={{ fontSize: 'clamp(36px,7vw,64px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 20 }}>
            Fresh <span style={{ color: '#8bc34a', textShadow: '0 0 30px rgba(139,195,74,0.6)' }}>Farm</span> to{' '}
            <span style={{ color: '#ffd700', textShadow: '0 0 30px rgba(255,215,0,0.6)' }}>Your Doorstep</span>
          </h1>

          <p style={{ fontSize: 18, color: '#aaa', marginBottom: 32, lineHeight: 1.6 }}>
            Pure cow milk, desi ghee & more — delivered fresh every morning from our village farm
          </p>

          {/* FARM IMAGE */}
          <div style={{
            width: '100%', maxWidth: 600, margin: '0 auto 36px',
            borderRadius: 24,
            overflow: 'hidden',
            border: '2px solid #2d6a2d',
            boxShadow: '0 0 40px rgba(92,184,92,0.4)',
          }}>
            <img src={farmImage} alt="CNN Farm Hub"
              style={{ width: '100%', height: 320, objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#products" onClick={playClick} style={{
              background: 'linear-gradient(135deg,#5cb85c,#3d8b3d)',
              color: '#fff', padding: '16px 36px',
              borderRadius: 50, fontSize: 16, fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 6px 25px rgba(92,184,92,0.4)'
            }}>🛒 Shop Now</a>
            <a href="#about" onClick={playClick} style={{
              background: 'transparent',
              color: '#ffd700', border: '2px solid #ffd700', padding: '16px 36px',
              borderRadius: 50, fontSize: 16, fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 0 20px rgba(255,215,0,0.2)'
            }}>📖 Our Story</a>
          </div>
        </div>
      </section>

      {/* BADGES */}
      <section style={{ background: '#0d1f0d', padding: '32px 20px' }}>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 900, margin: '0 auto' }}>
          {[
            { icon: "🌱", label: "100% Organic" },
            { icon: "🚚", label: "Daily Delivery" },
            { icon: "🐄", label: "Farm Fresh" },
            { icon: "✅", label: "No Preservatives" },
            { icon: "🏆", label: "Village Pure" },
          ].map(b => (
            <div key={b.label} onClick={playClick} style={{
              background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
              border: '1px solid #2d6a2d', borderRadius: 16,
              padding: '20px 28px', textAlign: 'center', minWidth: 130,
              cursor: 'pointer', transition: 'all 0.3s'
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='#8bc34a'; e.currentTarget.style.transform='translateY(-5px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='#2d6a2d'; e.currentTarget.style.transform='translateY(0)'; }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{b.icon}</div>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#8bc34a' }}>{b.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" style={{ padding: '80px 20px', background: '#060f06' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: '#fff' }}>
            Our <span style={{ color: '#ffd700' }}>Products</span>
          </h2>
          <p style={{ color: '#777', fontSize: 16, marginTop: 8 }}>Farm fresh, delivered to your doorstep every morning</p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
          gap: 24, maxWidth: 1100, margin: '0 auto'
        }}>
          {products.map(p => (
            <div key={p.id} onClick={playClick} style={{
              background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
              border: '1px solid #2d6a2d', borderRadius: 20, padding: '28px 24px',
              cursor: 'pointer', transition: 'all 0.3s'
            }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.borderColor='#8bc34a'; e.currentTarget.style.boxShadow='0 15px 40px rgba(139,195,74,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.borderColor='#2d6a2d'; e.currentTarget.style.boxShadow='none'; }}
            >
              <div style={{ fontSize: 52, textAlign: 'center', marginBottom: 16 }}>{p.emoji}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{p.name}</h3>
              <p style={{ fontSize: 13, color: '#888', marginBottom: 16, lineHeight: 1.5 }}>{p.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 18, fontWeight: 900, color: '#ffd700' }}>{p.price}</span>
                <a href={"https://wa.me/919999999999?text=Hi I want to order " + p.name}
                  target="_blank" rel="noreferrer"
                  style={{
                    background: 'linear-gradient(135deg,#5cb85c,#3d8b3d)',
                    color: '#fff', padding: '8px 18px',
                    borderRadius: 20, fontSize: 12, fontWeight: 700, textDecoration: 'none'
                  }}>Order Now</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FARM STORY */}
      <section id="about" style={{ padding: '80px 20px 40px', background: '#0a1a0a', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: '#fff' }}>
            Our <span style={{ color: '#ffd700' }}>Farm Story</span>
          </h2>
          <p style={{ color: '#777', fontSize: 16, marginTop: 8 }}>A journey of love, nature and pure goodness</p>
        </div>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: 0, bottom: 0, left: 0, width: 100, zIndex: 2,
            background: 'linear-gradient(to right,#0a1a0a,transparent)'
          }} />
          <div style={{
            position: 'absolute', top: 0, bottom: 0, right: 0, width: 100, zIndex: 2,
            background: 'linear-gradient(to left,#0a1a0a,transparent)'
          }} />
          <div style={{
            display: 'flex', gap: 24, width: 'max-content',
            animation: 'scroll-story 25s linear infinite'
          }}>
            {[...storyItems, ...storyItems].map((s, i) => (
              <div key={i} style={{
                background: 'linear-gradient(135deg,#0d2a0d,#1a2a00)',
                border: '1px solid #2d5a2d', borderRadius: 20,
                padding: 28, minWidth: 260, maxWidth: 260
              }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#8bc34a', marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: '#888', lineHeight: 1.6 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} style={{
        background: 'linear-gradient(135deg,#0d2a00,#1a3a00)',
        padding: '60px 20px'
      }}>
        <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 800, margin: '0 auto' }}>
          {[
            { id: 's1', label: 'Happy Cows' },
            { id: 's2', label: 'Families Served' },
            { id: 's3', label: 'Years of Farming' },
            { id: 's4', label: 'Organic' },
          ].map(s => (
            <div key={s.id} style={{ textAlign: 'center' }}>
              <div id={s.id} style={{ fontSize: 52, fontWeight: 900, color: '#ffd700', textShadow: '0 0 30px rgba(255,215,0,0.5)' }}>0</div>
              <div style={{ fontSize: 14, color: '#8bc34a', fontWeight: 600, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: '80px 20px', background: '#060f06' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: '#fff' }}>
            Contact <span style={{ color: '#8bc34a' }}>Us</span>
          </h2>
          <p style={{ color: '#777', fontSize: 16, marginTop: 8 }}>We would love to hear from you anytime</p>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
          gap: 20, maxWidth: 800, margin: '0 auto'
        }}>
          {[
            { icon: "📱", title: "WhatsApp", info: "+91 99999 99999" },
            { icon: "📧", title: "Email", info: "info@cnnfarmhub.com" },
            { icon: "📍", title: "Location", info: "Village Farm, India" },
          ].map(c => (
            <div key={c.title} onClick={playClick} style={{
              background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
              border: '1px solid #2d6a2d', borderRadius: 20,
              padding: '32px 20px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s'
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='#ffd700'; e.currentTarget.style.boxShadow='0 0 25px rgba(255,215,0,0.3)'; e.currentTarget.style.transform='translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='#2d6a2d'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='translateY(0)'; }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{c.icon}</div>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: '#8bc34a', marginBottom: 6 }}>{c.title}</h3>
              <p style={{ fontSize: 13, color: '#888' }}>{c.info}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;