import React, { useEffect, useState } from 'react';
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

const PLANS = [
  {
    name: 'Starter',
    monthly: 1499,
    yearly: 1199,
    desc: 'Perfect for early-stage startups that need a strong digital foundation.',
    color: '#f9f5ff',
    border: '#e9d5ff',
    accent: '#7c3aed',
    features: ['Brand identity (logo + colors)', '5-page responsive website', 'Mobile-optimized', 'SEO foundation setup', 'Google Analytics integration', '30 days post-launch support'],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Growth',
    monthly: 3499,
    yearly: 2799,
    desc: 'For scaling companies that want a premium web product and a strong brand.',
    color: '#0a0a0a',
    border: '#0a0a0a',
    accent: '#a78bfa',
    features: ['Everything in Starter', 'Full brand system (guidelines doc)', 'Up to 15 pages / CMS integration', 'Custom animations & interactions', 'Advanced SEO & performance tuning', '60 days support + 1 revision sprint'],
    cta: 'Most Popular',
    popular: true,
  },
  {
    name: 'Enterprise',
    monthly: 0,
    yearly: 0,
    desc: 'Bespoke engagement for large companies with complex digital requirements.',
    color: '#fff',
    border: '#f0f0f2',
    accent: '#09090b',
    features: ['Full discovery & strategy sprint', 'UX research & user testing', 'Custom design system', 'SaaS / platform development', 'AI & automation integrations', 'Dedicated PM + unlimited revisions'],
    cta: 'Contact Us',
    popular: false,
  },
];

const Pricing: React.FC = () => {
  const [yearly, setYearly] = useState(false);
  useReveal();

  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>

      {/* ── Hero ── */}
      <section style={{ paddingTop: 'calc(72px + 5rem)', paddingBottom: '3rem', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 35% at 50% 0%, #f9f5ff, transparent)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow anim-rise" style={{ color: '#7c3aed', marginBottom: '.75rem' }}>Pricing</p>
          <h1 className="h-display anim-rise-d1" style={{ maxWidth: 620, margin: '0 auto' }}>
            Transparent pricing.<br />
            <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>Exceptional value.</em>
          </h1>
          <p className="body-text anim-rise-d2" style={{ maxWidth: 480, margin: '1.75rem auto 2.5rem', fontSize: '1.05rem' }}>
            No hidden fees. No vague "contact us" for every plan. Just clear, honest pricing for real work.
          </p>

          {/* Billing toggle */}
          <div className="anim-rise-d3" style={{ display: 'flex', alignItems: 'center', gap: '.85rem', justifyContent: 'center' }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '.9rem', color: !yearly ? '#0a0a0a' : '#9ca3af', fontWeight: !yearly ? 600 : 400 }}>Monthly</span>
            <div className={`toggle-track ${yearly ? 'on' : ''}`} onClick={() => setYearly(y => !y)} role="switch" aria-checked={yearly}>
              <div className="toggle-thumb" />
            </div>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '.9rem', color: yearly ? '#0a0a0a' : '#9ca3af', fontWeight: yearly ? 600 : 400 }}>
              Yearly <span style={{ background: '#dcfce7', color: '#166534', borderRadius: 100, padding: '.15rem .6rem', fontSize: '.72rem', fontWeight: 600, marginLeft: '.3rem' }}>Save 20%</span>
            </span>
          </div>
        </div>
      </section>

      {/* ── Plans ── */}
      <section style={{ padding: '3rem 0 7rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
            {PLANS.map((p, i) => (
              <div key={i} className={`reveal d-${i+1}`} style={{
                background: p.color,
                border: `1.5px solid ${p.border}`,
                borderRadius: '1.75rem',
                padding: '2.5rem',
                position: 'relative',
                transition: 'all .35s cubic-bezier(.22,1,.36,1)',
              }}>
                {p.popular && (
                  <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', color: '#fff', borderRadius: 100, padding: '.3rem 1.25rem', fontFamily: "'Inter',sans-serif", fontSize: '.75rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    Most Popular
                  </div>
                )}

                <div style={{ marginBottom: '1.75rem' }}>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.8rem', fontWeight: 700, letterSpacing: '.15em', textTransform: 'uppercase', color: p.popular ? '#a78bfa' : '#9ca3af', marginBottom: '.75rem' }}>{p.name}</div>
                  <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: p.monthly === 0 ? '2.5rem' : '3.5rem', color: p.popular ? '#fff' : '#0a0a0a', letterSpacing: '-.04em', lineHeight: 1 }}>
                    {p.monthly === 0 ? 'Custom' : `$${yearly ? p.yearly! : p.monthly!}`}
                    {p.monthly !== 0 && <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '1rem', color: p.popular ? 'rgba(255,255,255,.5)' : '#9ca3af', fontWeight: 400, marginLeft: '.3rem' }}>/mo</span>}
                  </div>
                  <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '.88rem', color: p.popular ? 'rgba(255,255,255,.6)' : '#6b7280', marginTop: '.75rem', lineHeight: 1.6 }}>{p.desc}</p>
                </div>

                <div style={{ height: '1px', background: p.popular ? 'rgba(255,255,255,.1)' : '#f0f0f2', marginBottom: '1.75rem' }} />

                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '.85rem', marginBottom: '2rem' }}>
                  {p.features.map((f, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '.75rem', fontFamily: "'Inter',sans-serif", fontSize: '.9rem', color: p.popular ? 'rgba(255,255,255,.85)' : '#374151' }}>
                      <span style={{ width: 18, height: 18, borderRadius: '50%', background: p.popular ? 'rgba(167,139,250,.25)' : '#f3f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: p.popular ? '#a78bfa' : '#7c3aed', fontSize: '.7rem' }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <NavLink
                  to={p.monthly === 0 ? '/contact' : '/contact'}
                  className="btn"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    background: p.popular ? '#fff' : '#0a0a0a',
                    color: p.popular ? '#0a0a0a' : '#fff',
                    padding: '.85rem 1.5rem',
                  }}
                >
                  {p.cta} →
                </NavLink>
              </div>
            ))}
          </div>

          {/* Guarantee */}
          <div className="reveal" style={{ marginTop: '4rem', textAlign: 'center', padding: '2.5rem', background: '#fafafa', borderRadius: '1.5rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
            <h3 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '1.5rem', color: '#0a0a0a', marginBottom: '.5rem' }}>30-Day Satisfaction Guarantee</h3>
            <p className="body-text" style={{ maxWidth: 480, margin: '0 auto' }}>Not satisfied in the first 30 days? We'll refund your deposit — no questions asked. We're that confident in our work.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Pricing;
