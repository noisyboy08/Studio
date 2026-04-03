import React from 'react';
import { NavLink } from 'react-router-dom';

const LINKS = {
  Studio: [
    { label: 'Services', to: '/services' },
    { label: 'Our Work', to: '/work' },
    { label: 'About Us', to: '/about' },
    { label: 'Pricing', to: '/pricing' },
  ],
  Support: [
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
  ],
};

const Footer: React.FC = () => (
  <footer style={{ background: '#0a0a0a', padding: '5rem 1.75rem 2.5rem', marginTop: 'auto', position: 'relative' }}>
    {/* Subtle top glow */}
    <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)' }} />
    
    <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '4rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,.08)' }}>

        {/* Brand col */}
        <div>
          <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: '2rem', color: '#fff', letterSpacing: '-.04em', marginBottom: '1rem' }}>
            Studio<sup style={{ fontSize: '.65rem', verticalAlign: 'super' }}>®</sup>
          </div>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '.9rem', color: 'rgba(255,255,255,.45)', lineHeight: 1.75, maxWidth: 300, marginBottom: '1.75rem' }}>
            A digital design & engineering studio for founders and brands who refuse to settle for ordinary.
          </p>
          {/* Socials */}
          <div style={{ display: 'flex', gap: '.75rem' }}>
            {['X', 'in', '▲', 'Be'].map((s, i) => (
              <a key={i} href="#" aria-label={`Social ${s}`} style={{ width: 36, height: 36, background: 'rgba(255,255,255,.08)', borderRadius: '.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter',sans-serif", fontSize: '.75rem', fontWeight: 700, color: 'rgba(255,255,255,.5)', textDecoration: 'none', transition: 'all .25s cubic-bezier(0.4, 0, 0.2, 1)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(124,58,237,.3)'; (e.currentTarget as HTMLElement).style.color = '#fff'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.08)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.5)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}>
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(LINKS).map(([heading, links]) => (
          <div key={heading}>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.75rem', fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: '1.25rem' }}>{heading}</div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
              {links.map(l => (
                <li key={l.label}>
                  <NavLink to={l.to} style={{ display: 'inline-block', fontFamily: "'Inter',sans-serif", fontSize: '.9rem', color: 'rgba(255,255,255,.5)', textDecoration: 'none', transition: 'all .2s' }}
                    onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                    onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = 'rgba(255,255,255,.5)'; e.currentTarget.style.transform = 'translateX(0)'; }}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.8rem', color: 'rgba(255,255,255,.3)' }}>
          © {new Date().getFullYear()} Studio. All rights reserved.
        </div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '.8rem', color: 'rgba(255,255,255,.3)' }}>
          Crafted with obsession. ✦
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
