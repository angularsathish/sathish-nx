// src/components/BackToTop.tsx
import { useState, useEffect } from 'react';

const R = 22;
const CIRC = 2 * Math.PI * R; // ≈ 138.23

const BackToTop = () => {
  const [pct, setPct] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setPct(total > 0 ? Math.round((scrolled / total) * 100) : 0);
      setVisible(scrolled > 150);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const offset = CIRC * (1 - pct / 100);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        width: 56,
        height: 56,
        borderRadius: '50%',
        background: 'var(--bg-card)',
        border: 'none',
        cursor: 'pointer',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'var(--shadow-md)',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity .3s, transform .3s, visibility .3s',
        padding: 0,
      }}
    >
      {/* SVG ring */}
      <svg
        width="56" height="56"
        style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}
      >
        {/* track */}
        <circle cx="28" cy="28" r={R} fill="none" stroke="var(--border)" strokeWidth="3" />
        {/* progress arc */}
        <circle
          cx="28" cy="28" r={R}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset .18s linear' }}
        />
      </svg>

      {/* Inner content */}
      <i className="fas fa-chevron-up" style={{ color: 'var(--accent)', fontSize: '16px' }} />
    </button>
  );
};

export default BackToTop;
