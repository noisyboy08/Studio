import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
    const io = new IntersectionObserver(
      e => e.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const SERVICES = [
  {
    number: '01',
    icon: '✦',
    title: 'Brand Identity',
    tagline: 'Make them remember you.',
    desc: 'We build visual systems from the ground up — logos, color palettes, typography, motion guidelines, and complete brand books that hold together across every digital and physical context.',
    tags: ['Logo Design', 'Color System', 'Typography', 'Brand Book', 'Brand Strategy'],
    accent: '#f3f0ff',
    accentText: '#7c3aed',
  },
  {
    number: '02',
    icon: '⬡',
    title: 'Web Design & Development',
    tagline: 'Pixel perfect. Blazing fast.',
    desc: 'From marketing sites to full SaaS dashboards — we design and engineer high-performance web products using React, Next.js, and cutting-edge backend stacks. Every detail, every frame.',
    tags: ['React / Next.js', 'Custom CMS', 'E-Commerce', 'SaaS Platforms', 'API Integration'],
    accent: '#fdf0f3',
    accentText: '#e11d48',
  },
  {
    number: '03',
    icon: '◈',
    title: 'Motion & Interaction Design',
    tagline: 'When pixels come alive.',
    desc: 'Purposeful micro-interactions, scroll-driven animations, and cinematic transitions that make your product feel alive. We use GSAP, Framer Motion, and WebGL to create experiences that wow.',
    tags: ['GSAP Animations', 'WebGL / Three.js', 'Lottie', 'CSS Motion', 'Interactive Stories'],
    accent: '#f0fdf4',
    accentText: '#059669',
  },
  {
    number: '04',
    icon: '⌘',
    title: 'UX Strategy & Product Design',
    tagline: 'Design that converts.',
    desc: 'User research, competitive analysis, information architecture, prototyping, and usability testing — we map the full user journey to reduce friction and maximize meaningful action.',
    tags: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing'],
    accent: '#fff7ed',
    accentText: '#ea580c',
  },
  {
    number: '05',
    icon: '⊕',
    title: 'SEO & Digital Growth',
    tagline: 'Be found. Stay found.',
    desc: 'Technical SEO audits, content hierarchy optimization, Core Web Vitals tuning, and structured data implementation. We build visibility that compounds over time without burning budget.',
    tags: ['Technical SEO', 'Core Web Vitals', 'Schema Markup', 'Site Architecture', 'Analytics'],
    accent: '#eff6ff',
    accentText: '#2563eb',
  },
  {
    number: '06',
    icon: '❖',
    title: 'AI & Automation',
    tagline: 'The future, shipped today.',
    desc: 'LLM-powered features, custom AI assistants, workflow automation, and intelligent UI components. We integrate AI thoughtfully — not just as a buzzword, but as a real force multiplier.',
    tags: ['LLM Integration', 'AI Chatbots', 'Automation APIs', 'Data Pipelines', 'RAG Systems'],
    accent: '#fef9c3',
    accentText: '#b45309',
  },
];

const Services: React.FC = () => {
  useReveal();

  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>
      {/* ── Hero ── */}
      <section style={{ paddingTop: 'calc(72px + 5rem)', paddingBottom: '5rem', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 40% at 50% 0%, #f9f5ff, transparent)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow anim-rise" style={{ color: '#7c3aed', marginBottom: '.75rem' }}>Our Services</p>
          <h1 className="h-display anim-rise-d1" style={{ maxWidth: 700, margin: '0 auto' }}>
            Everything you need.<br />
            <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>Nothing you don't.</em>
          </h1>
          <p className="body-text anim-rise-d2" style={{ maxWidth: 520, margin: '1.75rem auto 0', fontSize: '1.05rem' }}>
            Six core disciplines. One seamless team. Deep expertise across the full digital product lifecycle.
          </p>
        </div>
      </section>

      {/* ── Services List ── */}
      <section style={{ padding: '2rem 0 7rem' }}>
        <div className="container">
          {SERVICES.map((s, i) => (
            <div key={i} className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', padding: '3.5rem 0', borderBottom: '1px solid #f0f0f2', alignItems: 'start' }}>

              {/* Left */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '.75rem', fontWeight: 700, color: '#d1d5db', letterSpacing: '.15em' }}>{s.number}</span>
                  <div style={{ width: 44, height: 44, background: s.accent, borderRadius: '.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>{s.icon}</div>
                </div>
                <h2 className="h-title" style={{ fontSize: '1.75rem', marginBottom: '.5rem' }}>{s.title}</h2>
                <p style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '1.05rem', color: s.accentText }}>{s.tagline}</p>
              </div>

              {/* Right */}
              <div>
                <p className="body-text" style={{ marginBottom: '1.75rem', fontSize: '1rem' }}>{s.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
                  {s.tags.map((t, j) => (
                    <span key={j} className="tag" style={{ background: s.accent, color: s.accentText }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section style={{ background: '#0a0a0a', padding: '5rem 1.75rem', textAlign: 'center' }}>
        <h2 className="reveal" style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff', letterSpacing: '-.03em', marginBottom: '1rem' }}>
          Ready to work with us?
        </h2>
        <p className="reveal d-1" style={{ fontFamily: "'Inter',sans-serif", color: 'rgba(255,255,255,.55)', marginBottom: '2.25rem', fontSize: '1rem' }}>
          Let's talk about your next big idea.
        </p>
        <NavLink to="/contact" className="btn btn-white reveal d-2">Start a Project →</NavLink>
      </section>
    </div>
  );
};

export default Services;
