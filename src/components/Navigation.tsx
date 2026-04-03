import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const NAV = [
  { label: 'Home',         path: '/' },
  { label: 'Services',     path: '/services' },
  { label: 'Work',         path: '/work' },
  { label: 'About',        path: '/about' },
  { label: 'Pricing',      path: '/pricing' },
  { label: 'Contact',      path: '/contact' },
];

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'all 0.4s cubic-bezier(.22,1,.36,1)',
          background: scrolled ? 'rgba(255,255,255,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
        }}
        aria-label="Main navigation"
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

          {/* Logo */}
          <NavLink to="/" style={{ textDecoration: 'none' }} aria-label="Home Studio">
            <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: '1.6rem', letterSpacing: '-0.04em', color: '#0a0a0a' }}>
              Studio<sup style={{ fontSize: '.65rem', verticalAlign: 'super' }}>®</sup>
            </span>
          </NavLink>

          {/* Desktop Links */}
          <ul style={{ display: 'flex', alignItems: 'center', gap: '2rem', listStyle: 'none', margin: 0, padding: 0 }} className="hidden md:flex">
            {NAV.map(item => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  style={({ isActive }) => ({
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '.88rem',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? '#0a0a0a' : '#6b7280',
                    textDecoration: 'none',
                    transition: 'color .2s',
                    letterSpacing: '.01em',
                  })}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <NavLink to="/contact" className="btn btn-dark hidden md:inline-flex" style={{ padding: '.6rem 1.5rem', fontSize: '.85rem' }}>
            Get Started →
          </NavLink>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', flexDirection: 'column', gap: 5 }}
            className="md:hidden"
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: 'block', width: 22, height: 1.5, background: '#0a0a0a', borderRadius: 2,
                transition: 'all .3s',
                transform: mobileOpen
                  ? i === 0 ? 'rotate(45deg) translate(4.5px,4.5px)'
                  : i === 2 ? 'rotate(-45deg) translate(4.5px,-4.5px)'
                  : 'scaleX(0)'
                  : 'none',
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)', padding: '1.5rem 1.75rem 2rem', borderTop: '1px solid #f0f0f2' }}>
            {NAV.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                style={({ isActive }) => ({
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.1rem',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#0a0a0a' : '#6b7280',
                  textDecoration: 'none',
                  padding: '.75rem 0',
                  borderBottom: '1px solid #f5f5f7',
                })}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/contact" className="btn btn-dark" style={{ marginTop: '1.25rem', display: 'block', textAlign: 'center' }}>
              Get Started →
            </NavLink>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navigation;
