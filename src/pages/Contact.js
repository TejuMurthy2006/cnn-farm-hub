import React, { useState } from 'react';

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

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    if (!form.name || !form.phone || !form.message) {
      alert('Please fill all fields!');
      return;
    }
    const msg = `Hi CNN Farm Hub!%0AMy name is ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank');
    setSubmitted(true);
    playClick();
  }

  return (
    <div style={{ background: '#0a1a0a', minHeight: '100vh', fontFamily: "'Segoe UI', sans-serif" }}>

      <section style={{
        background: 'linear-gradient(135deg,#0a2a0a,#1a3a00)',
        padding: '60px 20px', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: 'clamp(32px,6vw,52px)', fontWeight: 900, color: '#fff', marginBottom: 12 }}>
          Contact <span style={{ color: '#ffd700' }}>Us</span>
        </h1>
        <p style={{ color: '#888', fontSize: 16 }}>We would love to hear from you. Reach out anytime!</p>
      </section>

      <section style={{ padding: '80px 20px', background: '#060f06' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 48 }}>

          <div>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: '#fff', marginBottom: 32 }}>
              Get in <span style={{ color: '#8bc34a' }}>Touch</span>
            </h2>

            {[
              { icon: "📱", title: "WhatsApp / Call", info: "+91 86188 54283", link: `https://wa.me/${PHONE}` },
              { icon: "📧", title: "Email", info: "cnnfarmhub@gmail.com", link: "mailto:cnnfarmhub@gmail.com" },
              { icon: "📍", title: "Location", info: "Village Farm, India", link: "#" },
              { icon: "🕐", title: "Working Hours", info: "Mon–Sun: 5AM – 9PM", link: "#" },
            ].map(c => (
              <a key={c.title} href={c.link} target="_blank" rel="noreferrer"
                onClick={playClick}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
                  border: '1px solid #2d6a2d', borderRadius: 16,
                  padding: '16px 20px', marginBottom: 16,
                  textDecoration: 'none', transition: 'all 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='#8bc34a'; e.currentTarget.style.transform='translateX(5px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='#2d6a2d'; e.currentTarget.style.transform='translateX(0)'; }}
              >
                <div style={{ fontSize: 28 }}>{c.icon}</div>
                <div>
                  <p style={{ fontSize: 12, color: '#8bc34a', fontWeight: 700, marginBottom: 2 }}>{c.title}</p>
                  <p style={{ fontSize: 14, color: '#fff', fontWeight: 600 }}>{c.info}</p>
                </div>
              </a>
            ))}
          </div>

          <div style={{
            background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
            border: '1px solid #2d6a2d', borderRadius: 24, padding: 32
          }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
                <h3 style={{ fontSize: 22, fontWeight: 900, color: '#8bc34a', marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ color: '#888', marginBottom: 24 }}>We will contact you on WhatsApp shortly.</p>
                <button onClick={() => setSubmitted(false)} style={{
                  background: 'linear-gradient(135deg,#5cb85c,#3d8b3d)',
                  color: '#fff', border: 'none', padding: '12px 28px',
                  borderRadius: 20, fontSize: 14, fontWeight: 700, cursor: 'pointer'
                }}>Send Another</button>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: 22, fontWeight: 900, color: '#fff', marginBottom: 24 }}>
                  Send a <span style={{ color: '#ffd700' }}>Message</span>
                </h2>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, color: '#8bc34a', fontWeight: 700, marginBottom: 8 }}>Your Name</label>
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    style={{
                      width: '100%', padding: '12px 16px',
                      background: '#0a1a0a', border: '1px solid #2d6a2d',
                      borderRadius: 12, color: '#fff', fontSize: 14,
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, color: '#8bc34a', fontWeight: 700, marginBottom: 8 }}>Phone Number</label>
                  <input
                    type="tel" name="phone" value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    style={{
                      width: '100%', padding: '12px 16px',
                      background: '#0a1a0a', border: '1px solid #2d6a2d',
                      borderRadius: 12, color: '#fff', fontSize: 14,
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: 13, color: '#8bc34a', fontWeight: 700, marginBottom: 8 }}>Message</label>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange}
                    placeholder="What would you like to order or ask?"
                    rows={4}
                    style={{
                      width: '100%', padding: '12px 16px',
                      background: '#0a1a0a', border: '1px solid #2d6a2d',
                      borderRadius: 12, color: '#fff', fontSize: 14,
                      outline: 'none', resize: 'vertical'
                    }}
                  />
                </div>

                <button onClick={handleSubmit} style={{
                  width: '100%',
                  background: 'linear-gradient(135deg,#25d366,#128c7e)',
                  color: '#fff', border: 'none', padding: '16px',
                  borderRadius: 12, fontSize: 16, fontWeight: 700,
                  cursor: 'pointer', boxShadow: '0 6px 25px rgba(37,211,102,0.4)'
                }}>
                  📱 Send via WhatsApp
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 20px 80px', background: '#060f06' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: '#fff', marginBottom: 24, textAlign: 'center' }}>
            Find <span style={{ color: '#8bc34a' }}>Us</span>
          </h2>
          <div style={{ borderRadius: 20, overflow: 'hidden', border: '2px solid #2d6a2d', boxShadow: '0 0 40px rgba(92,184,92,0.2)' }}>
            <iframe
              title="CNN Farm Hub Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%" height="400"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
          <p style={{ color: '#555', fontSize: 12, textAlign: 'center', marginTop: 12 }}>Update the Google Maps link with your exact farm location</p>
        </div>
      </section>

    </div>
  );
}

export default Contact;