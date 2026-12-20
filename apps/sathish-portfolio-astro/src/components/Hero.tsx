import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { getExpYears } from '../utils/experience';

export default function Hero() {
  const exp = getExpYears();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll<HTMLElement>('[data-h]');
    gsap.fromTo(els,
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.1 }
    );
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as any).__lenis;
    lenis ? lenis.scrollTo(el, { offset: -80, duration: 1.3 })
          : window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">

      {/* Dot grid background */}
      <div className="dot-grid absolute inset-0 opacity-50" style={{ pointerEvents: 'none' }} />

      {/* Radial gradient fade — center glow */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 70% 60% at 60% 50%, var(--accent-bg) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center" ref={ref}>

          {/* ── Text ── */}
          <div className="space-y-6 order-2 lg:order-1">

            <div data-h>
              <span className="badge-available">
                <span className="pulse-dot inline-block w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                Available for hire · ₹625 / hr
              </span>
            </div>

            <div data-h>
              <h1 className="font-display font-bold leading-[1.1]"
                style={{ fontSize: 'clamp(2.4rem,5.5vw,3.8rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}>
                Hi, I'm<br />
                <span className="text-gradient">Sathish Kumar</span>
              </h1>
            </div>

            <div data-h>
              <p className="text-xl font-semibold font-display" style={{ color: 'var(--text)' }}>
                Senior Full Stack Developer
              </p>
              <p className="font-mono text-sm mt-1 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <i className="fas fa-building text-xs" style={{ color: 'var(--accent)' }} />
                ShelfPerks / 2497 Inc. &nbsp;·&nbsp; Puducherry, India
              </p>
            </div>

            <p data-h className="text-base leading-relaxed max-w-lg" style={{ color: 'var(--text-muted)' }}>
              {exp}+ years building scalable retail and e-commerce platforms. Specialised in
              Angular, React, Node.js, and GraphQL. Currently powering ShelfPerks — a
              full retail operating system combining POS, inventory, and payments.
            </p>

            <div data-h className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo('projects')} className="btn-primary">
                <i className="fas fa-briefcase text-sm" /> View Projects
              </button>
              <a href="/resume" className="btn-outline">
                <i className="fas fa-file-lines text-sm" /> Download Resume
              </a>
            </div>

            {/* Stats */}
            <div data-h className="grid grid-cols-3 gap-4 pt-5"
              style={{ borderTop: '1px solid var(--border)' }}>
              {[
                { v: `${exp}+`, l: 'Years Exp.' },
                { v: '10+',  l: 'Projects'   },
                { v: '₹625', l: 'Per Hour'   },
              ].map(s => (
                <div key={s.l}>
                  <div className="font-display text-2xl font-black" style={{ color: 'var(--text)' }}>{s.v}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-subtle)' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Photo ── */}
          <div className="order-1 lg:order-2 flex justify-center" data-h>
            <div className="relative">

              {/* Spinning ring */}
              <div className="absolute inset-0 rounded-full spin-slow" style={{
                border: '2px dashed var(--accent-border)',
                transform: 'scale(1.1)',
              }} />

              {/* Accent blobs */}
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full"
                style={{ background: 'var(--accent-bg)', filter: 'blur(2px)' }} />
              <div className="absolute -bottom-4 -left-4 w-10 h-10 rounded-full"
                style={{ background: 'rgba(14,165,233,0.12)', filter: 'blur(2px)' }} />

              {/* Photo */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden"
                style={{ border: '4px solid var(--bg-card)', boxShadow: 'var(--shadow-lg), 0 0 0 1px var(--border)' }}>
                <img src="/img/sathish.png" alt="Sathish Kumar" className="w-full h-full object-cover" />
              </div>

              {/* Open to work */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  background: 'var(--bg-card)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border)',
                  whiteSpace: 'nowrap',
                }}>
                <span className="pulse-dot inline-block w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>Open to Work</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
