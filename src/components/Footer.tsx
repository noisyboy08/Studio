import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/footer.css';

const FOOTER_NAV = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [signedUp, setSignedUp] = useState(false);

  const onNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSignedUp(true);
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="site-footer">
      <div className="site-footer__texture" aria-hidden />

      <div className="site-footer__inner">
        <div className="container">
          <div className="footer-top">
            <div className="footer-wordmark">
              Studio<sup>®</sup>
            </div>

            <nav className="footer-bracket-nav" aria-label="Footer">
              <span className="footer-bracket" aria-hidden>
                [
              </span>
              <ul>
                {FOOTER_NAV.map(item => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) => (isActive ? 'active' : undefined)}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <span className="footer-bracket" aria-hidden>
                ]
              </span>
            </nav>

            <div className="footer-newsletter">
              <p className="footer-newsletter__label">Sign up for studio notes &amp; project drops</p>
              {signedUp ? (
                <p className="footer-newsletter__thanks">You&apos;re on the list.</p>
              ) : (
                <form className="footer-newsletter__form" onSubmit={onNewsletter}>
                  <label htmlFor="footer-email" className="sr-only">
                    Email for newsletter
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Your email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <button type="submit" className="footer-newsletter__submit" aria-label="Subscribe">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M7 17L17 7M17 7H9M17 7V15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-bleed wordmark: one column per letter so the row uses the full width */}
        <div className="footer-hero-bleed" aria-hidden>
          <div className="footer-hero-letters" role="presentation">
            {'STUDIO'.split('').map((char, i) => (
              <span key={i} className="footer-hero-letter">
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="container">
          <div className="footer-bottom">
            <div>
              © {new Date().getFullYear()} Studio / All rights reserved
            </div>

            <div className="footer-bottom__legal">
              <NavLink to="/faq">FAQ</NavLink>
              <NavLink to="/contact">Contact</NavLink>
              <a href="#">Privacy policy</a>
              <a href="#">Terms of service</a>
            </div>

            <div className="footer-bottom__social">
              <a href="#" aria-label="X">
                X
              </a>
              <a href="#" aria-label="LinkedIn">
                LinkedIn
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span>Digital design &amp; engineering</span>
              <button type="button" className="footer-back-top" onClick={scrollTop} aria-label="Back to top">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 19V5M12 5l-6 6M12 5l6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
