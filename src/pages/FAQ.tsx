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

const FAQS = [
  {
    q: 'How long does a typical project take?',
    a: 'Most brand identity projects take 2-3 weeks. Full website projects range from 4-8 weeks depending on scope. We will give you a detailed timeline after our discovery call.',
  },
  {
    q: 'Do you work with early-stage startups?',
    a: 'Absolutely. We love working with founders early — it is the best time to establish a strong brand foundation. Our Starter plan is designed specifically for this stage.',
  },
  {
    q: 'What does your process look like?',
    a: 'We follow a 4-phase process: Discover (research & brief) → Define (strategy & architecture) → Design (visual & UX design) → Deliver (development & handoff). Clear milestones, zero guesswork.',
  },
  {
    q: 'Will I own everything at the end?',
    a: 'Yes — completely. All source files, design assets, code repositories, and intellectual property transfer to you upon final payment. No lock-in, no licensing traps.',
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Every plan includes a post-launch support window. We also offer monthly retainers for teams who want a studio on-call for continuous improvements and updates.',
  },
  {
    q: 'Can I request revisions during the project?',
    a: 'Yes. Each phase includes structured revision rounds so feedback is collected efficiently. Growth plan clients get an additional dedicated revision sprint after delivery.',
  },
  {
    q: 'Do you work with international clients?',
    a: "Yes — all of our work is fully remote and we've worked with clients across 30+ countries. We schedule across time zones to ensure smooth collaboration.",
  },
  {
    q: 'What tech stack do you use for development?',
    a: "We primarily build with React, Next.js, TypeScript, and Tailwind CSS. For backends and CMSs we use Supabase, Sanity, Contentful, or custom REST/GraphQL APIs depending on requirements.",
  },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  useReveal();

  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>

      {/* ── Hero ── */}
      <section style={{ paddingTop: 'calc(72px + 5rem)', paddingBottom: '4rem', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 35% at 50% 0%, #fff7ed, transparent)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow anim-rise" style={{ color: '#ea580c', marginBottom: '.75rem' }}>FAQ</p>
          <h1 className="h-display anim-rise-d1" style={{ maxWidth: 600, margin: '0 auto' }}>
            All your questions,<br />
            <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>honestly answered.</em>
          </h1>
          <p className="body-text anim-rise-d2" style={{ maxWidth: 460, margin: '1.75rem auto 0', fontSize: '1.05rem' }}>
            If you do not find what you are looking for — just ask us directly on the contact page.
          </p>
        </div>
      </section>

      {/* ── FAQ List ── */}
      <section style={{ padding: '2rem 0 7rem' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          {FAQS.map((f, i) => (
            <div key={i} className={`reveal d-${(i % 3) + 1}`} style={{ borderBottom: '1px solid #f0f0f2' }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                style={{
                  width: '100%',
                  padding: '1.75rem 0',
                  background: 'none',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '1.2rem', color: '#0a0a0a', lineHeight: 1.35 }}>
                  {f.q}
                </span>
                <span style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: open === i ? '#0a0a0a' : '#f5f5f7',
                  color: open === i ? '#fff' : '#6b7280',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, fontSize: '1.2rem', lineHeight: 1,
                  transition: 'all .3s',
                  transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                }}>
                  +
                </span>
              </button>

              {/* Answer */}
              <div className={`faq-answer ${open === i ? 'open' : ''}`}>
                <p style={{
                  fontFamily: "'Inter',sans-serif",
                  fontSize: '.95rem',
                  lineHeight: 1.75,
                  color: '#6b7280',
                  paddingBottom: '1.75rem',
                  margin: 0,
                }}>
                  {f.a}
                </p>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="reveal" style={{ marginTop: '4rem', background: '#f9f5ff', borderRadius: '1.5rem', padding: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <h3 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '1.4rem', color: '#0a0a0a', marginBottom: '.5rem' }}>
                Still have questions?
              </h3>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '.9rem', color: '#6b7280' }}>
                We are just a message away. No bots, no fluff.
              </p>
            </div>
            <NavLink to="/contact" className="btn btn-dark">Talk to Us →</NavLink>
          </div>
        </div>
      </section>

    </div>
  );
};

export default FAQ;
