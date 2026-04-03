import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';

/* ── Scroll-reveal hook ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── Logos ── */
const LOGOS = ['Vercel','Stripe','Linear','Notion','Figma','Supabase','Vercel','Stripe','Linear','Notion','Figma','Supabase'];

/* ── Services Preview ── */
const SERVICES = [
  { icon: '✦', title: 'Brand Identity', desc: 'Logos, typography, color systems, and complete visual identities that command attention.', color: '#f3f0ff' },
  { icon: '⬡', title: 'Web Design & Dev', desc: 'Pixel-perfect, performant websites built with modern frameworks — zero compromises.', color: '#fdf0f3' },
  { icon: '◈', title: 'Motion & Animation', desc: 'Cinematic micro-interactions and scroll experiences that breathe life into interfaces.', color: '#f0fdf4' },
  { icon: '⌘', title: 'Product Strategy', desc: 'User research, information architecture, and data-driven UX to maximize engagement.', color: '#fff7ed' },
];

const Home: React.FC = () => {
  useReveal();

  return (
    <div style={{ overflowX: 'hidden' }}>

      {/* ════════════════════════════════
          HERO SECTION
      ════════════════════════════════ */}
      <section
        id="hero"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 1.75rem',
          paddingTop: 'calc(72px + 3rem)',
          paddingBottom: '4rem',
          position: 'relative',
          zIndex: 10,
        }}
        aria-labelledby="hero-heading"
      >
        {/* Eyebrow badge */}
        <div className="anim-rise" style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', background: '#f9f5ff', border: '1px solid #e9d5ff', borderRadius: 100, padding: '.35rem 1rem', marginBottom: '2rem' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7c3aed', display: 'inline-block' }} />
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '.78rem', fontWeight: 600, color: '#7c3aed', letterSpacing: '.12em', textTransform: 'uppercase' }}>Digital Studio · Est. 2024</span>
        </div>

        {/* Heading */}
        <h1 id="hero-heading" className="anim-rise-d1" style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(3rem, 8.5vw, 7.5rem)',
          lineHeight: .95,
          letterSpacing: '-0.04em',
          color: '#0a0a0a',
          maxWidth: 960,
          margin: '0 auto',
        }}>
          We craft{' '}
          <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>digital</em>
          <br />
          experiences that{' '}
          <span className="grad-text">endure.</span>
        </h1>

        {/* Sub */}
        <p className="anim-rise-d2 body-text" style={{ maxWidth: 520, margin: '2rem auto 0', fontSize: '1.1rem' }}>
          A premium design & engineering studio for founders, brands, and builders who refuse to settle for ordinary.
        </p>

        {/* CTAs */}
        <div className="anim-rise-d3" style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <NavLink to="/work" className="btn btn-dark" style={{ padding: '.9rem 2.5rem', fontSize: '.95rem' }}>
            See Our Work →
          </NavLink>
          <NavLink to="/contact" className="btn btn-ghost" style={{ padding: '.9rem 2.5rem', fontSize: '.95rem' }}>
            Start a Project
          </NavLink>
        </div>

        {/* Social proof strip */}
        <div className="anim-rise-d4" style={{ marginTop: '3.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {/* Avatars */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {['#7c3aed','#ec4899','#f97316','#10b981','#3b82f6'].map((c,i)=>(
              <div key={i} style={{ width:34, height:34, borderRadius:'50%', background:c, border:'2.5px solid #fff', marginLeft: i===0?0:-10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.7rem', color:'#fff', fontWeight:700, zIndex:5-i }}>
                {String.fromCharCode(65+i)}
              </div>
            ))}
          </div>
          <div style={{ textAlign:'left' }}>
            <div style={{ fontFamily:"'Inter',sans-serif", fontSize:'.82rem', fontWeight:600, color:'#0a0a0a' }}>Trusted by 200+ founders</div>
            <div style={{ fontFamily:"'Inter',sans-serif", fontSize:'.75rem', color:'#9ca3af' }}>★★★★★ 4.9 · 50+ projects shipped</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position:'absolute', bottom:'2rem', left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:6, opacity:.5 }}>
          <span style={{ fontFamily:"'Inter',sans-serif", fontSize:'.72rem', letterSpacing:'.15em', textTransform:'uppercase', color:'#9ca3af' }}>scroll</span>
          <div style={{ width:1, height:32, background:'linear-gradient(to bottom, #9ca3af, transparent)' }} />
        </div>
      </section>

      {/* ════════════════════════════════
          TRUST BAR / LOGO CLOUD
      ════════════════════════════════ */}
      <section style={{ padding:'3.5rem 0', borderTop:'1px solid #f5f5f7', borderBottom:'1px solid #f5f5f7', background:'#fafafa', overflow:'hidden', position:'relative', zIndex:10 }}>
        <p style={{ textAlign:'center', fontFamily:"'Inter',sans-serif", fontSize:'.78rem', letterSpacing:'.2em', textTransform:'uppercase', color:'#d1d5db', marginBottom:'2rem' }}>
          Trusted by teams at leading companies
        </p>
        <div style={{ display:'flex', overflow:'hidden' }}>
          <div className="anim-marquee" style={{ display:'flex', gap:'3.5rem', alignItems:'center', whiteSpace:'nowrap', flexShrink:0 }}>
            {LOGOS.map((name, i) => (
              <span key={i} style={{ fontFamily:"'Instrument Serif', Georgia, serif", fontSize:'1.4rem', color:'#c4c4cc', letterSpacing:'-.02em', userSelect:'none' }}>
                {name}
              </span>
            ))}
          </div>
          <div className="anim-marquee" aria-hidden="true" style={{ display:'flex', gap:'3.5rem', alignItems:'center', whiteSpace:'nowrap', flexShrink:0 }}>
            {LOGOS.map((name, i) => (
              <span key={i} style={{ fontFamily:"'Instrument Serif', Georgia, serif", fontSize:'1.4rem', color:'#c4c4cc', letterSpacing:'-.02em', userSelect:'none' }}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SERVICES PREVIEW
      ════════════════════════════════ */}
      <section style={{ padding:'7rem 0', position:'relative', zIndex:10, background:'#fff' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
            <p className="eyebrow reveal" style={{ color:'#7c3aed', marginBottom:'.75rem' }}>What We Do</p>
            <h2 className="h-display reveal d-1" style={{ maxWidth:580, margin:'0 auto' }}>
              Crafted for the<br />
              <em style={{ color:'#9ca3af', fontStyle:'italic' }}>exceptional.</em>
            </h2>
            <p className="body-text reveal d-2" style={{ maxWidth:480, margin:'1.5rem auto 0' }}>
              From brand identity to full-stack engineering — we handle every pixel.
            </p>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(250px, 1fr))', gap:'1.25rem' }}>
            {SERVICES.map((s, i) => (
              <div key={i} className={`card reveal d-${i+1}`} style={{ padding:'2.25rem', position:'relative', overflow:'hidden' }}>
                <div style={{ width:52, height:52, background:s.color, borderRadius:'.85rem', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.4rem', marginBottom:'1.5rem' }}>
                  {s.icon}
                </div>
                <h3 style={{ fontFamily:"'Instrument Serif', Georgia, serif", fontSize:'1.35rem', letterSpacing:'-.02em', color:'#0a0a0a', marginBottom:'.65rem' }}>{s.title}</h3>
                <p style={{ fontFamily:"'Inter',sans-serif", fontSize:'.9rem', lineHeight:1.7, color:'#6b7280' }}>{s.desc}</p>
                <div style={{ marginTop:'1.5rem' }}>
                  <NavLink to="/services" style={{ fontFamily:"'Inter',sans-serif", fontSize:'.85rem', fontWeight:600, color:'#7c3aed', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 }}>
                    Learn more <span>→</span>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign:'center', marginTop:'3rem' }}>
            <NavLink to="/services" className="btn btn-ghost">View All Services →</NavLink>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FINAL CTA STRIP
      ════════════════════════════════ */}
      <section style={{ margin:'0 1.75rem 5rem', borderRadius:'2rem', background:'linear-gradient(135deg, #0a0a0a 0%, #1a0533 100%)', padding:'5rem 2rem', textAlign:'center', position:'relative', overflow:'hidden', zIndex:10 }}>
        {/* Decorative blobs */}
        <div style={{ position:'absolute', width:300, height:300, borderRadius:'50%', background:'rgba(124,58,237,.25)', filter:'blur(80px)', top:-80, left:-60, pointerEvents:'none' }} />
        <div style={{ position:'absolute', width:250, height:250, borderRadius:'50%', background:'rgba(236,72,153,.2)', filter:'blur(70px)', bottom:-60, right:-40, pointerEvents:'none' }} />

        <div style={{ position:'relative', zIndex:1 }}>
          <p className="eyebrow reveal" style={{ color:'#a78bfa', marginBottom:'1.25rem' }}>Let's Build Something</p>
          <h2 className="reveal d-1" style={{
            fontFamily:"'Instrument Serif', Georgia, serif",
            fontSize:'clamp(2.2rem, 5vw, 3.5rem)',
            lineHeight:1.05,
            letterSpacing:'-.04em',
            color:'#fff',
            marginBottom:'1.25rem',
            maxWidth:620,
            marginLeft:'auto',
            marginRight:'auto',
          }}>
            Your next project deserves{' '}
            <em style={{ color:'#c084fc', fontStyle:'italic' }}>more than average.</em>
          </h2>
          <p className="reveal d-2" style={{ fontFamily:"'Inter',sans-serif", fontSize:'1rem', color:'rgba(255,255,255,.6)', maxWidth:420, margin:'0 auto 2.5rem' }}>
            Tell us about your idea and let's turn it into something the world will remember.
          </p>
          <div className="reveal d-3" style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
            <NavLink to="/contact" className="btn btn-white" style={{ padding:'.9rem 2.5rem', fontSize:'.95rem' }}>
              Start Your Project →
            </NavLink>
            <NavLink to="/work" className="btn" style={{ background:'rgba(255,255,255,.1)', color:'#fff', border:'1px solid rgba(255,255,255,.2)', padding:'.9rem 2.5rem', fontSize:'.95rem' }}>
              See Our Work
            </NavLink>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
