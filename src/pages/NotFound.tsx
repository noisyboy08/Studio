import React from 'react';
import { NavLink } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 1.75rem', background: '#fff' }}>
      <p className="eyebrow anim-rise" style={{ color: '#ef4444', marginBottom: '.75rem' }}>Error 404</p>
      <h1 className="h-display anim-rise-d1" style={{ maxWidth: 600 }}>
        This page got lost in the<br />
        <em style={{ color: '#9ca3af', fontStyle: 'italic' }}>digital aether.</em>
      </h1>
      <p className="body-text anim-rise-d2" style={{ marginTop: '1.5rem', marginBottom: '2.5rem', maxWidth: 400 }}>
        We couldn't track down the page you were looking for. It might have been moved or deleted.
      </p>
      <div className="anim-rise-d3">
        <NavLink to="/" className="btn btn-dark">Return to Homepage →</NavLink>
      </div>
    </div>
  );
};

export default NotFound;
