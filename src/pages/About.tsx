import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
    const io = new IntersectionObserver(
      e => e.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const STATS = [
  { value: '5+', label: 'Years of Craft' },
  { value: '200+', label: 'Projects Shipped' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '12', label: 'Team Members' },
];

const VALUES = [
  { icon: '◎', title: 'Obsession over details', desc: 'We zoom into the pixel-level details so your users never have to think about them.' },
  { icon: '⬡', title: 'Systems thinking', desc: 'We build scalable design systems, not one-off mocks. Everything connects.' },
  { icon: '↗', title: 'Bias for shipping', desc: 'We iterate fast, test early, and deliver working products — not endless revisions.' },
  { icon: '⊙', title: 'Radical transparency', desc: 'Clear communication, honest timelines, and no hidden surprises — ever.' },
];

const TEAM = [
  { name: 'Aryan Mehta', role: 'Founder & Creative Director', color: '#7c3aed', initials: 'AM' },
  { name: 'Sofia Reyes', role: 'Lead UI/UX Designer', color: '#ec4899', initials: 'SR' },
  { name: 'Kai Nakamura', role: 'Head of Engineering', color: '#f97316', initials: 'KN' },
  { name: 'Lena Schmidt', role: 'Motion Designer', color: '#10b981', initials: 'LS' },
];

const About: React.FC = () => {
  useReveal();

  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>

      {/* ── Hero ── */}
      <section style={{ paddingTop: 'calc(72px + 5rem)', paddingBottom: '4rem', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 45% at 50% 0%, #fdf4ff, transparent)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow anim-rise" style={{ color: '#ec4899', marginBottom: '.75rem' }}>Our Story</p>
          <h1 className="h-display anim-rise-d1" style={{ maxWidth: 720 }}>
            We believe great design<br />
            <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>changes everything.</em>
          </h1>
          <p className="body-text anim-rise-d2" style={{ maxWidth: 560, marginTop: '1.75rem', fontSize: '1.05rem' }}>
            Our studio was founded on a simple conviction: the internet deserves better. Better craft, better experience, better meaning. We exist to raise that bar — one pixel at a time.
          </p>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section style={{ background: '#0a0a0a', padding: '3.5rem 1.75rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {STATS.map((s, i) => (
            <div key={i} className={`reveal d-${i+1}`}>
              <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(2.5rem,5vw,3.5rem)', color: '#fff', letterSpacing: '-.04em', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.82rem', color: 'rgba(255,255,255,.45)', marginTop: '.5rem', letterSpacing: '.05em' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story split ── */}
      <section style={{ padding: '7rem 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div className="reveal-l">
            <div style={{ aspectRatio: '4/5', borderRadius: '2rem', overflow: 'hidden', background: 'linear-gradient(135deg, #f3f0ff 0%, #fce7f3 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div className="anim-float" style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '7rem', opacity: .18, userSelect: 'none' }}>Æ</div>
              <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '1.25rem 1.5rem' }}>
                  <div style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '1.2rem', color: '#0a0a0a' }}>"Quality is not an act. It is a habit."</div>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.8rem', color: '#9ca3af', marginTop: '.5rem' }}>— Aristotle, our daily reminder</div>
                </div>
              </div>
            </div>
          </div>
          <div className="reveal-r">
            <p className="eyebrow" style={{ color: '#7c3aed', marginBottom: '.75rem' }}>Founded 2024</p>
            <h2 className="h-title" style={{ marginBottom: '1.5rem' }}>Built by obsessives,<br />for the discerning.</h2>
            <p className="body-text" style={{ marginBottom: '1.25rem' }}>
              We started as a two-person freelance operation and grew into a tight-knit studio of designers, engineers, and strategists who share one thing: an unreasonable standard for quality.
            </p>
            <p className="body-text" style={{ marginBottom: '2rem' }}>
              We don't do cookie-cutter work. Every project starts with deep listening, moves through rigorous research, and lands as something genuinely distinctive — not a variation on a template.
            </p>
            <NavLink to="/work" className="btn btn-dark">View Our Work →</NavLink>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section style={{ padding: '5rem 0 7rem', background: '#fafafa' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="eyebrow reveal" style={{ color: '#ec4899', marginBottom: '.75rem' }}>How We Work</p>
            <h2 className="h-title reveal d-1">Our Core Values</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {VALUES.map((v, i) => (
              <div key={i} className={`card reveal d-${i+1}`} style={{ padding: '2rem' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '1.25rem', color: '#0a0a0a' }}>{v.icon}</div>
                <h3 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '1.25rem', color: '#0a0a0a', marginBottom: '.65rem' }}>{v.title}</h3>
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '.9rem', lineHeight: 1.7, color: '#6b7280' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section style={{ padding: '7rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="eyebrow reveal" style={{ color: '#7c3aed', marginBottom: '.75rem' }}>The Team</p>
            <h2 className="h-title reveal d-1">Faces behind the work.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {TEAM.map((m, i) => (
              <div key={i} className={`reveal d-${i+1}`} style={{ textAlign: 'center' }}>
                <div style={{ width: 96, height: 96, borderRadius: '50%', background: m.color, margin: '0 auto 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, color: '#fff', fontFamily: "'Inter',sans-serif", boxShadow: `0 0 0 4px ${m.color}22` }}>
                  {m.initials}
                </div>
                <div style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '1.2rem', color: '#0a0a0a' }}>{m.name}</div>
                <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.82rem', color: '#9ca3af', marginTop: '.35rem' }}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
