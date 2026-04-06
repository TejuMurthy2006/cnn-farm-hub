import React, { useState } from 'react';
import milkImg from '../milk.jpeg';
import gheeImg from '../ghee.jpeg';
import curdImg from '../curd.jpeg';
import paneerImg from '../paneer.jpeg';
import buttermilkImg from '../buttermilk.jpeg';
import butterImg from '../butter.jpeg';

const PHONE = '918618854283';

const allProducts = [
  { id: 1, name: "Fresh Cow Milk", price: "₹60/litre", img: milkImg, category: "Milk", desc: "Pure, fresh cow milk delivered daily from our village farm. Rich in calcium and protein.", nutrition: "Fat: 3.5% | Protein: 3.2% | Calcium: 120mg" },
  { id: 2, name: "Pure Desi Ghee", price: "₹850/500g", img: gheeImg, category: "Ghee", desc: "Hand-churned desi ghee made from fresh village cream. Pure A2 cow ghee.", nutrition: "Fat: 99.9% | Vitamin A | Vitamin D" },
  { id: 3, name: "Fresh Curd", price: "₹50/500g", img: curdImg, category: "Curd", desc: "Thick, creamy curd set fresh every morning on the farm.", nutrition: "Protein: 3.5% | Calcium: 110mg | Probiotics" },
  { id: 4, name: "Fresh Paneer", price: "₹120/250g", img: paneerImg, category: "Paneer", desc: "Soft homemade paneer from pure farm milk, made fresh daily.", nutrition: "Protein: 18g | Calcium: 480mg | Fat: 20g" },
  { id: 5, name: "Buttermilk", price: "₹20/500ml", img: buttermilkImg, category: "Milk", desc: "Refreshing natural buttermilk, perfect for hot summer days.", nutrition: "Fat: 0.5% | Protein: 3.3% | Probiotics" },
  { id: 6, name: "White Butter", price: "₹180/250g", img: butterImg, category: "Butter", desc: "Natural white butter made fresh from pure farm cream.", nutrition: "Fat: 80% | Vitamin A | Vitamin E" },
];

const categories = ["All", "Milk", "Ghee", "Curd", "Paneer", "Butter"];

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

function Products() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

  return (
    <div style={{ background: '#0a1a0a', minHeight: '100vh', fontFamily: "'Segoe UI', sans-serif" }}>

      <section style={{
        background: 'linear-gradient(135deg,#0a2a0a,#1a3a00)',
        padding: '60px 20px', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: 'clamp(32px,6vw,52px)', fontWeight: 900, color: '#fff', marginBottom: 12 }}>
          Our <span style={{ color: '#ffd700' }}>Products</span>
        </h1>
        <p style={{ color: '#888', fontSize: 16 }}>Farm fresh dairy — delivered to your doorstep every morning</p>
      </section>

      <section style={{ padding: '32px 20px', background: '#060f06' }}>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 800, margin: '0 auto' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => { setActiveCategory(cat); playClick(); }} style={{
              background: activeCategory === cat ? 'linear-gradient(135deg,#5cb85c,#3d8b3d)' : 'transparent',
              color: activeCategory === cat ? '#fff' : '#8bc34a',
              border: '1px solid #2d6a2d',
              padding: '8px 20px', borderRadius: 20,
              fontSize: 13, fontWeight: 700, cursor: 'pointer'
            }}>{cat}</button>
          ))}
        </div>
      </section>

      <section style={{ padding: '40px 20px 80px', background: '#060f06' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
          gap: 24, maxWidth: 1100, margin: '0 auto'
        }}>
          {filtered.map(p => (
            <div key={p.id} style={{
              background: 'linear-gradient(135deg,#0d2a0d,#1a3a00)',
              border: '1px solid #2d6a2d', borderRadius: 20,
              overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s'
            }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.borderColor='#8bc34a'; e.currentTarget.style.boxShadow='0 15px 40px rgba(139,195,74,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.borderColor='#2d6a2d'; e.currentTarget.style.boxShadow='none'; }}
            >
              <div style={{ width: '100%', height: 200, overflow: 'hidden' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '20px 20px 24px' }}>
                <div style={{ display: 'inline-block', background: 'rgba(139,195,74,0.15)', color: '#8bc34a', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 10, marginBottom: 10 }}>{p.category}</div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: '#888', marginBottom: 10, lineHeight: 1.5 }}>{p.desc}</p>
                <p style={{ fontSize: 11, color: '#5a8a5a', marginBottom: 16 }}>📊 {p.nutrition}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: '#ffd700' }}>{p.price}</span>
                  <a href={"https://wa.me/" + PHONE + "?text=Hi I want to order " + p.name}
                    target="_blank" rel="noreferrer" onClick={playClick}
                    style={{
                      background: 'linear-gradient(135deg,#5cb85c,#3d8b3d)',
                      color: '#fff', padding: '10px 20px',
                      borderRadius: 20, fontSize: 13, fontWeight: 700, textDecoration: 'none'
                    }}>📱 Order Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Products;