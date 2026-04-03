import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-40"
      style={{
        paddingTop: 'calc(8rem - 75px)',
      }}
      aria-labelledby="hero-headline"
    >
      {/* Main Headline */}
      <h1
        id="hero-headline"
        className="animate-fade-rise font-instrument max-w-7xl font-normal"
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(2.8rem, 8vw, 7rem)',
          lineHeight: 0.95,
          letterSpacing: '-2.46px',
          color: '#000000',
        }}
      >
        Beyond{' '}
        <em
          style={{
            color: '#6F6F6F',
            fontStyle: 'italic',
          }}
        >
          silence,
        </em>{' '}
        we build{' '}
        <em
          style={{
            color: '#6F6F6F',
            fontStyle: 'italic',
          }}
        >
          the eternal.
        </em>
      </h1>

      {/* Description */}
      <p
        className="animate-fade-rise-delay text-base sm:text-lg max-w-2xl mt-8 leading-relaxed"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: '#6F6F6F',
        }}
      >
        Building platforms for brilliant minds, fearless makers, and thoughtful
        souls. Through the noise, we craft digital havens for deep work and pure
        flows.
      </p>

      {/* Hero CTA Button */}
      <button
        id="begin-journey-hero"
        className="animate-fade-rise-delay-2 text-base rounded-full mt-12 transition-all duration-200"
        style={{
          backgroundColor: '#000000',
          color: '#FFFFFF',
          padding: '1.25rem 3.5rem',
          fontFamily: "'Inter', sans-serif",
          fontSize: '1rem',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 400,
          letterSpacing: '0.01em',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.03)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
        }}
        aria-label="Begin your journey with the Studio"
      >
        Begin Journey
      </button>
    </section>
  );
};

export default HeroSection;
