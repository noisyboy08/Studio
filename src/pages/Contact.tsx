import React, { useEffect, useState } from 'react';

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

type FormState = { name: string; email: string; budget: string; message: string };

const BUDGETS = ['< $2,000', '$2,000 – $5,000', '$5,000 – $15,000', '$15,000+', 'Not sure yet'];

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({ name: '', email: '', budget: '', message: '' });
  const [status, setStatus] = useState<'idle'|'loading'|'sent'>('idle');
  useReveal();

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setStatus('loading');
      setTimeout(() => setStatus('sent'), 1200);
    }
  };

  return (
    <div style={{ overflowX: 'hidden', background: '#fff' }}>

      {/* ── Hero ── */}
      <section style={{ paddingTop: 'calc(72px + 5rem)', paddingBottom: '3rem' }}>
        <div className="container">
          <p className="eyebrow anim-rise" style={{ color: '#10b981', marginBottom: '.75rem' }}>Get In Touch</p>
          <h1 className="h-display anim-rise-d1" style={{ maxWidth: 640 }}>
            Let's build something<br />
            <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>remarkable together.</em>
          </h1>
        </div>
      </section>

      {/* ── Content ── */}
      <section style={{ padding: '1rem 0 7rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '5rem', alignItems: 'start' }}>

          {/* Left sidebar */}
          <div className="reveal-l">
            <p className="body-text" style={{ marginBottom: '3rem', fontSize: '1rem' }}>
              Whether you have a fully scoped brief or just a vague idea — we love a good conversation. Fill in the form and we'll get back to you within 24 hours.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { icon: '✉', label: 'Email', value: 'hello@aethera.studio' },
                { icon: '⊕', label: 'Availability', value: 'Open for projects — Q3 2025' },
                { icon: '◎', label: 'Response time', value: 'Within 24 hours, always' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, background: '#f5f5f7', borderRadius: '.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1rem', color: '#0a0a0a' }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.78rem', color: '#9ca3af', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '.25rem' }}>{item.label}</div>
                    <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.92rem', color: '#0a0a0a', fontWeight: 500 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial blurb */}
            <div style={{ marginTop: '3.5rem', padding: '1.75rem', background: '#f9f5ff', borderRadius: '1.25rem', borderLeft: '3px solid #7c3aed' }}>
              <p style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontStyle: 'italic', fontSize: '1rem', color: '#0a0a0a', lineHeight: 1.7, marginBottom: '.75rem' }}>
                "The team turned our messy vision into a brand we're genuinely proud of. 10/10 would recommend."
              </p>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.78rem', color: '#7c3aed', fontWeight: 600 }}>— Marco R., CEO at Luminary Finance</div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal-r">
            {status === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '5rem 2rem', background: '#f0fdf4', borderRadius: '2rem' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '1.25rem' }}>🎉</div>
                <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: '2rem', color: '#0a0a0a', marginBottom: '.75rem' }}>Message sent!</h2>
                <p className="body-text">We'll be in touch within 24 hours. In the meantime, feel free to browse our work.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <label style={{ fontFamily: "'Inter',sans-serif", fontSize: '.82rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '.45rem' }}>Your name *</label>
                    <input id="contact-name" type="text" required value={form.name} onChange={set('name')} placeholder="Alex Johnson" className="field" />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Inter',sans-serif", fontSize: '.82rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '.45rem' }}>Email *</label>
                    <input id="contact-email" type="email" required value={form.email} onChange={set('email')} placeholder="alex@company.com" className="field" />
                  </div>
                </div>

                <div>
                  <label style={{ fontFamily: "'Inter',sans-serif", fontSize: '.82rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '.45rem' }}>Budget range</label>
                  <select id="contact-budget" value={form.budget} onChange={set('budget')} className="field" style={{ appearance: 'none' }}>
                    <option value="">Select a range…</option>
                    {BUDGETS.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ fontFamily: "'Inter',sans-serif", fontSize: '.82rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '.45rem' }}>Tell us about your project *</label>
                  <textarea id="contact-message" required rows={5} value={form.message} onChange={set('message')} placeholder="What are you building? What's the timeline? What does success look like?" className="field" style={{ resize: 'none' }} />
                </div>

                <button id="contact-submit" type="submit" disabled={status === 'loading'} className="btn btn-dark" style={{ marginTop: '.5rem', padding: '1rem 2rem', fontSize: '.95rem', justifyContent: 'center', opacity: status === 'loading' ? 0.7 : 1, cursor: status === 'loading' ? 'wait' : 'pointer' }}>
                  {status === 'loading' ? 'Sending...' : 'Send Message →'}
                </button>
                <p className="caption" style={{ textAlign: 'center' }}>No spam. No cold calls. Just real conversation.</p>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
