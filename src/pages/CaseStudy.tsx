import React, { useEffect } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import { PROJECTS } from './Work';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
    const io = new IntersectionObserver(
      e => e.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
      { threshold: 0.08 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Extended data for case study details
const DETAILS: Record<string, {
  challenge: string;
  process: string;
  outcome: string;
  images: string[];
  results: { label: string; value: string }[];
}> = {
  'luminary-finance': {
    challenge: 'Luminary Finance had grown rapidly but their legacy dashboard hadn\'t kept pace. Users were churning due to information overload, slow load times, and a cluttered UI that obscured the insights they paid for.',
    process: 'We ran a 2-week discovery sprint with 12 key users, identifying critical pain points. We then restructured the information architecture, designed a modular component system in Figma, and rebuilt the front-end with React and TypeScript for peak performance.',
    outcome: 'The redesigned dashboard launched in Q1 2025 to universal praise. User task completion improved by 78% and monthly churn dropped by 41% within 60 days of launch.',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599658880436-c61792e70672?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1400&q=85&auto=format&fit=crop',
    ],
    results: [
      { label: 'Task Completion', value: '+78%' },
      { label: 'Churn Reduction', value: '-41%' },
      { label: 'Load Speed', value: '2.1s avg' },
      { label: 'NPS Score', value: '72 → 91' },
    ],
  },
  'nomad-gear': {
    challenge: 'Nomad Gear Co. was entering a saturated premium outdoor market. They needed a brand with the soul of adventure and the polish of a luxury product — one that could stand on a shelf next to Patagonia and Arc\'teryx.',
    process: 'Starting with extensive mood-boarding and competitor analysis, we distilled the brand essence into three words: Raw, Refined, Relentless. We designed a wordmark system, a flexible color palette drawn from nature, and a full set of brand guidelines covering every touchpoint.',
    outcome: 'The brand launched at Outdoor Retailer 2025 and was featured in Kinfolk magazine. DTC revenue hit $200k in the first month of launch.',
    images: [
      'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1400&q=85&auto=format&fit=crop',
    ],
    results: [
      { label: 'Launch Revenue', value: '$200k' },
      { label: 'Press Features', value: '12+' },
      { label: 'Instagram Growth', value: '0→42k' },
      { label: 'Retail Partners', value: '8 stores' },
    ],
  },
  'epoch-studios': {
    challenge: 'Epoch Studios was a rising creative agency with brilliant work but a generic visual brand. Their motion assets felt inconsistent across platforms, weakening the impact of their portfolio presentations.',
    process: 'We built a motion brand language — a set of timing curves, transition styles, and particle-based signature elements unique to Epoch. We then produced their flagship reel, a suite of Instagram templates, and an animated logo system.',
    outcome: 'The new motion identity elevated Epoch\'s perceived value significantly. They closed three enterprise clients within 60 days of launching the rebrand, citing the new creative materials as the deciding factor.',
    images: [
      'https://images.unsplash.com/photo-1536240478700-b869ad10e2a5?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551817958-d9d86fb29431?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500549602-78f90dcfe3d4?w=1400&q=85&auto=format&fit=crop',
    ],
    results: [
      { label: 'New Clients Won', value: '3 enterprise' },
      { label: 'Reel Impressions', value: '1.2M' },
      { label: 'Deliverables', value: '60+ assets' },
      { label: 'Turnaround', value: '3 weeks' },
    ],
  },
  'aria-health': {
    challenge: 'Aria Health\'s patient app had a 68% drop-off rate during onboarding. Users found it confusing, clinical, and anxiety-inducing — the exact opposite of the calm, empowering experience the product promised.',
    process: 'Our UX team ran moderated usability tests with 20 patients and used the findings to redesign the onboarding flow from scratch. We introduced progressive disclosure, conversational microcopy, and a calming visual language based on biophilic design principles.',
    outcome: 'Post-launch data was transformative. Onboarding completion rose from 32% to 89%. Average session length increased by 3.4 minutes, and 30-day retention improved by 55%.',
    images: [
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1400&q=85&auto=format&fit=crop',
    ],
    results: [
      { label: 'Onboarding Rate', value: '32%→89%' },
      { label: 'Retention +30d', value: '+55%' },
      { label: 'Session Length', value: '+3.4 min' },
      { label: 'Support Tickets', value: '-62%' },
    ],
  },
  'velox-platform': {
    challenge: 'Velox needed to go from a validated MVP to a production-grade B2B SaaS platform in 16 weeks. Their existing design was fragmented, with no design system and a codebase patched together across three contractors.',
    process: 'We embedded a designer and two engineers into the Velox team. We started by auditing and standardizing the existing code, then designed and built a complete design system with 80+ components. We shipped in 14-week sprints ending with a full platform release.',
    outcome: 'The platform launched on time. Velox closed a $4.2M Series A, citing the production-quality UI as a key factor in investor confidence. They are now serving 140+ enterprise customers.',
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1400&q=85&auto=format&fit=crop',
    ],
    results: [
      { label: 'Series A Raised', value: '$4.2M' },
      { label: 'Components Built', value: '80+' },
      { label: 'Enterprise Clients', value: '140+' },
      { label: 'Shipped On Time', value: '100%' },
    ],
  },
  'opal-jewellery': {
    challenge: 'Opal Jewellery was pricing at par with Cartier but their digital presence looked like a mid-market Shopify store. The disconnect was costing them conversions and signaling a brand that had not yet "earned" its price point.',
    process: 'We led a full brand audit, then redesigned everything — the visual identity, packaging, e-commerce UX, product photography direction, and email sequences. We custom-built a Shopify theme from scratch to match the elevated brand vision.',
    outcome: 'Within 90 days of launch, online conversion rate tripled. Average order value increased by $340. Most importantly, the brand is now consistently featured in luxury lifestyle editorial.',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1400&q=85&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1400&q=85&auto=format&fit=crop',
    ],
    results: [
      { label: 'Conversion Rate', value: '3× increase' },
      { label: 'Avg Order Value', value: '+$340' },
      { label: 'Editorial Features', value: '6 in 90 days' },
      { label: 'Revenue Growth', value: '+228%' },
    ],
  },
};

const CaseStudy: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  useReveal();

  const project = PROJECTS.find(p => p.id === id);
  const detail = id ? DETAILS[id] : undefined;

  if (!project || !detail) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
        <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '2.5rem', marginBottom: '1rem' }}>Case study not found</h2>
        <button onClick={() => navigate('/work')} className="btn btn-dark">← Back to Work</button>
      </div>
    );
  }

  const currentIndex = PROJECTS.findIndex(p => p.id === id);
  const next = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>

      {/* ── Hero Image ── */}
      <section style={{ position: 'relative', height: '75vh', minHeight: 500 }}>
        <img
          src={detail.images[0]}
          alt={project.title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }} />

        {/* Back button */}
        <button
          onClick={() => navigate('/work')}
          style={{
            position: 'absolute', top: 'calc(72px + 1.5rem)', left: '1.75rem',
            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#fff', fontFamily: "'Inter',sans-serif", fontSize: '.85rem', fontWeight: 500,
            padding: '.5rem 1.1rem', borderRadius: 100, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6,
            transition: 'background .2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
        >
          ← All Work
        </button>

        {/* Hero text */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '3.5rem 1.75rem', maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.75rem' }}>
            <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <span style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 100, padding: '.3rem .9rem', fontFamily: "'Inter',sans-serif", fontSize: '.75rem', fontWeight: 600, color: '#fff' }}>
                {project.cat}
              </span>
              {project.tags.map(t => (
                <span key={t} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 100, padding: '.3rem .9rem', fontFamily: "'Inter',sans-serif", fontSize: '.75rem', color: 'rgba(255,255,255,0.7)' }}>
                  {t}
                </span>
              ))}
            </div>
            <h1 className="anim-rise" style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 'clamp(2.5rem,6vw,5rem)', color: '#fff', lineHeight: 1.05, letterSpacing: '-.03em', marginBottom: '.75rem' }}>
              {project.title}
            </h1>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '1.05rem', color: 'rgba(255,255,255,0.7)', maxWidth: 560 }}>
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* ── Meta strip ── */}
      <section style={{ borderBottom: '1px solid #f0f0f2', padding: '2rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2rem' }}>
            {[
              { label: 'Year', value: project.year },
              { label: 'Category', value: project.cat },
              { label: 'Role', value: project.role },
              { label: 'Client', value: project.title },
            ].map(item => (
              <div key={item.label}>
                <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.72rem', fontWeight: 600, letterSpacing: '.15em', textTransform: 'uppercase', color: '#9ca3af', marginBottom: '.4rem' }}>
                  {item.label}
                </div>
                <div style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '1.15rem', color: '#0a0a0a' }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Results bar ── */}
      <section style={{ background: '#0a0a0a', padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {detail.results.map(r => (
              <div key={r.label} className="reveal">
                <div style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '3rem', color: '#fff', lineHeight: 1, marginBottom: '.5rem' }}>
                  {r.value}
                </div>
                <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.8rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '.1em', textTransform: 'uppercase' }}>
                  {r.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story ── */}
      <section style={{ padding: '7rem 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '6rem', alignItems: 'start' }}>
          <div style={{ position: 'sticky', top: 'calc(72px + 2rem)' }}>
            <p className="eyebrow reveal" style={{ color: project.accent, marginBottom: '.75rem' }}>The Challenge</p>
            <h2 className="reveal d-1" style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 'clamp(1.8rem,3vw,2.5rem)', color: '#0a0a0a', lineHeight: 1.15, letterSpacing: '-.02em' }}>
              The problem worth solving.
            </h2>
          </div>
          <p className="reveal body-text" style={{ fontSize: '1.05rem', lineHeight: 1.85, color: '#374151', paddingTop: '.25rem' }}>
            {detail.challenge}
          </p>
        </div>
      </section>

      {/* ── Image 2 ── */}
      <div className="container reveal" style={{ marginBottom: '5rem' }}>
        <img
          src={detail.images[1]}
          alt={`${project.title} process`}
          style={{ width: '100%', borderRadius: '1.5rem', objectFit: 'cover', height: '55vh', minHeight: 400, display: 'block' }}
        />
      </div>

      {/* ── Process ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '6rem', alignItems: 'start' }}>
          <div style={{ position: 'sticky', top: 'calc(72px + 2rem)' }}>
            <p className="eyebrow reveal" style={{ color: project.accent, marginBottom: '.75rem' }}>Process</p>
            <h2 className="reveal d-1" style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 'clamp(1.8rem,3vw,2.5rem)', color: '#0a0a0a', lineHeight: 1.15, letterSpacing: '-.02em' }}>
              How we approached it.
            </h2>
          </div>
          <p className="reveal body-text" style={{ fontSize: '1.05rem', lineHeight: 1.85, color: '#374151', paddingTop: '.25rem' }}>
            {detail.process}
          </p>
        </div>
      </section>

      {/* ── Image 3 ── */}
      <div className="container reveal" style={{ marginBottom: '5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <img
          src={detail.images[1]}
          alt={`${project.title} work`}
          style={{ width: '100%', borderRadius: '1.5rem', objectFit: 'cover', height: '45vh', display: 'block' }}
        />
        <img
          src={detail.images[2]}
          alt={`${project.title} outcome`}
          style={{ width: '100%', borderRadius: '1.5rem', objectFit: 'cover', height: '45vh', display: 'block' }}
        />
      </div>

      {/* ── Outcome ── */}
      <section style={{ padding: '5rem 0 7rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '6rem', alignItems: 'start' }}>
          <div style={{ position: 'sticky', top: 'calc(72px + 2rem)' }}>
            <p className="eyebrow reveal" style={{ color: project.accent, marginBottom: '.75rem' }}>Outcome</p>
            <h2 className="reveal d-1" style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 'clamp(1.8rem,3vw,2.5rem)', color: '#0a0a0a', lineHeight: 1.15, letterSpacing: '-.02em' }}>
              What we achieved together.
            </h2>
          </div>
          <p className="reveal body-text" style={{ fontSize: '1.05rem', lineHeight: 1.85, color: '#374151', paddingTop: '.25rem' }}>
            {detail.outcome}
          </p>
        </div>
      </section>

      {/* ── Next Project ── */}
      <section style={{ borderTop: '1px solid #f0f0f2', padding: '5rem 0' }}>
        <div className="container">
          <p className="eyebrow reveal" style={{ marginBottom: '2rem', textAlign: 'center' }}>Next Project</p>
          <div
            className="reveal"
            onClick={() => navigate(`/work/${next.id}`)}
            style={{
              position: 'relative', borderRadius: '2rem', overflow: 'hidden',
              height: '45vh', minHeight: 360, cursor: 'pointer',
            }}
          >
            <img
              src={next.image}
              alt={next.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5)', transition: 'transform 0.5s, filter 0.5s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.filter = 'brightness(0.6)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'brightness(0.5)'; }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
            <div style={{ position: 'absolute', bottom: '2.5rem', left: '2.5rem' }}>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.78rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: '.5rem' }}>{next.cat}</div>
              <div style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '2.2rem', color: '#fff', letterSpacing: '-.02em' }}>{next.title}</div>
            </div>
            <div style={{ position: 'absolute', bottom: '2.5rem', right: '2.5rem', width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem' }}>
              →
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: '#0a0a0a', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container">
          <p className="eyebrow reveal" style={{ color: '#a78bfa', marginBottom: '1rem' }}>Ready to Start?</p>
          <h2 className="reveal d-1" style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff', letterSpacing: '-.03em', marginBottom: '2rem', maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            Let's build something like this for you.
          </h2>
          <NavLink to="/contact" className="btn btn-white reveal d-2">
            Start a Conversation →
          </NavLink>
        </div>
      </section>

    </div>
  );
};

export default CaseStudy;
