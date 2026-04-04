import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function useReveal() {
  useEffect(() => {
    const run = () => {
      const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
      const io = new IntersectionObserver(
        e => e.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
        { threshold: 0.08 }
      );
      els.forEach(el => io.observe(el));
      return () => io.disconnect();
    };
    return run();
  }, []);
}

const FILTERS = ['All', 'Branding', 'Web Design', 'Product', 'Motion'];

export const PROJECTS = [
  {
    id: 'luminary-finance',
    title: 'Luminary Finance',
    cat: 'Web Design',
    sub: 'SaaS Dashboard · 2025',
    accent: '#7c3aed',
    span: 2,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop',
    tags: ['React', 'TypeScript', 'Figma'],
    summary: 'A complete SaaS analytics dashboard redesign for a fintech company managing $2B in assets.',
    year: '2025',
    role: 'UI Design, Front-End Development',
  },
  {
    id: 'nomad-gear',
    title: 'Nomad Gear Co.',
    cat: 'Branding',
    sub: 'Brand Identity · 2025',
    accent: '#e11d48',
    span: 1,
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&q=80&auto=format&fit=crop',
    tags: ['Logo', 'Typography', 'Brand System'],
    summary: 'Full brand identity system for a premium outdoor adventure gear company launching into retail.',
    year: '2025',
    role: 'Brand Strategy, Visual Identity',
  },
  {
    id: 'epoch-studios',
    title: 'Epoch Studios',
    cat: 'Motion',
    sub: 'Motion Design · 2024',
    accent: '#059669',
    span: 1,
    image: 'https://images.unsplash.com/photo-1536240478700-b869ad10e2a5?w=800&q=80&auto=format&fit=crop',
    tags: ['After Effects', 'Cinema 4D', 'Animation'],
    summary: 'Animated brand intro, social media templates, and product reveal reels for a creative studio.',
    year: '2024',
    role: 'Motion Design, Direction',
  },
  {
    id: 'aria-health',
    title: 'Aria Health',
    cat: 'Product',
    sub: 'UX Strategy · 2025',
    accent: '#ea580c',
    span: 1,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&auto=format&fit=crop',
    tags: ['UX Research', 'Prototyping', 'Figma'],
    summary: 'Patient-first digital health platform redesign, reducing onboarding time by 60% and boosting retention.',
    year: '2025',
    role: 'UX Strategy, Product Design',
  },
  {
    id: 'velox-platform',
    title: 'Velox Platform',
    cat: 'Web Design',
    sub: 'Full Platform · 2024',
    accent: '#2563eb',
    span: 1,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop',
    tags: ['Next.js', 'Tailwind', 'Supabase'],
    summary: 'End-to-end design and development of a B2B logistics management SaaS platform.',
    year: '2024',
    role: 'Full-Stack Design & Dev',
  },
  {
    id: 'opal-jewellery',
    title: 'Opal Jewellery',
    cat: 'Branding',
    sub: 'Luxury Brand · 2024',
    accent: '#b45309',
    span: 2,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80&auto=format&fit=crop',
    tags: ['Luxury', 'Print', 'E-Commerce'],
    summary: 'Ultra-premium brand identity, packaging system, and Shopify store for a high-jewellery atelier.',
    year: '2024',
    role: 'Creative Direction, Brand + Web',
  },
];

const Work: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [hovered, setHovered] = useState<number | null>(null);
  const navigate = useNavigate();
  useReveal();

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>

      {/* ── Hero ── */}
      <section style={{ paddingTop: 'calc(72px + 5rem)', paddingBottom: '3rem' }}>
        <div className="container">
          <p className="eyebrow anim-rise" style={{ color: '#2563eb', marginBottom: '.75rem' }}>Our Work</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
            <h1 className="h-display anim-rise-d1" style={{ maxWidth: 580 }}>
              Work that<br />
              <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>speaks for itself.</em>
            </h1>
            <p className="body-text anim-rise-d2" style={{ maxWidth: 360, marginBottom: '.5rem' }}>
              200+ projects across branding, digital products, and motion — each crafted with an obsessive eye for quality.
            </p>
          </div>
        </div>
      </section>

      {/* ── Filter tabs ── */}
      <div style={{ padding: '1.25rem 0 2rem', position: 'sticky', top: 72, zIndex: 20, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid #f0f0f2' }}>
        <div className="container" style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontFamily: "'Inter',sans-serif", fontSize: '.85rem', fontWeight: filter === f ? 600 : 400,
                padding: '.45rem 1.25rem', borderRadius: 100, border: 'none', cursor: 'pointer',
                background: filter === f ? '#0a0a0a' : '#f5f5f7',
                color: filter === f ? '#fff' : '#6b7280',
                transition: 'all .25s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: filter === f ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── Grid ── */}
      <section style={{ padding: '3rem 0 8rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {visible.map((p, i) => (
              <div
                key={p.id}
                className={`reveal d-${(i % 3) + 1}`}
                onClick={() => navigate(`/work/${p.id}`)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  gridColumn: p.span === 2 ? 'span 2' : 'span 1',
                  aspectRatio: p.span === 2 ? '16/7' : '4/5',
                  position: 'relative',
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transform: hovered === i ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
                  transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s',
                  boxShadow: hovered === i ? '0 32px 64px rgba(0,0,0,0.18)' : '0 4px 24px rgba(0,0,0,0.08)',
                }}
              >
                {/* Real photo background */}
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    position: 'absolute', inset: 0, width: '100%', height: '100%',
                    objectFit: 'cover',
                    transform: hovered === i ? 'scale(1.06)' : 'scale(1)',
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                    filter: 'brightness(0.75)',
                  }}
                />

                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)',
                }} />

                {/* Category pill */}
                <div style={{ position: 'absolute', top: '1.5rem', left: '1.75rem', zIndex: 2 }}>
                  <span style={{
                    background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: 100, padding: '.3rem .9rem',
                    fontFamily: "'Inter',sans-serif", fontSize: '.75rem', fontWeight: 600, color: '#fff',
                  }}>
                    {p.cat}
                  </span>
                </div>

                {/* Bottom info */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 1.75rem', zIndex: 2 }}>
                  {/* Tags */}
                  <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '.75rem' }}>
                    {p.tags.map(t => (
                      <span key={t} style={{
                        fontFamily: "'Inter',sans-serif", fontSize: '.68rem', fontWeight: 500,
                        color: 'rgba(255,255,255,0.7)', letterSpacing: '.08em',
                        background: 'rgba(255,255,255,0.12)', borderRadius: 100, padding: '.2rem .65rem',
                      }}>{t}</span>
                    ))}
                  </div>

                  <div style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: p.span === 2 ? '2rem' : '1.4rem', color: '#fff', lineHeight: 1.15, marginBottom: '.35rem' }}>
                    {p.title}
                  </div>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.78rem', color: 'rgba(255,255,255,0.6)' }}>
                    {p.sub}
                  </div>

                  {/* Arrow CTA — slides up on hover */}
                  <div style={{
                    marginTop: '.85rem',
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    fontFamily: "'Inter',sans-serif", fontSize: '.82rem', fontWeight: 600, color: '#fff',
                    opacity: hovered === i ? 1 : 0,
                    transform: hovered === i ? 'translateY(0)' : 'translateY(8px)',
                    transition: 'opacity 0.3s, transform 0.3s',
                  }}>
                    View Case Study →
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '5rem' }}>
            <Link to="/contact" className="btn btn-dark" style={{ display: 'inline-flex' }}>
              Start Your Project →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Work;
