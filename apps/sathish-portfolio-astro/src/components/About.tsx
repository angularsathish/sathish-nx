import { useState, useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getExpYears } from '../utils/experience';

interface Progress { frontend: number; backend: number; devops: number; database: number; }

const About = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [progress, setProgress]   = useState<Progress>({ frontend: 0, backend: 0, devops: 0, database: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const reposRef   = useRef<HTMLDivElement>(null);
  const commitRef  = useRef<HTMLDivElement>(null);
  const prsRef     = useRef<HTMLDivElement>(null);
  const card1Ref   = useRef<HTMLDivElement>(null);
  const card2Ref   = useRef<HTMLDivElement>(null);

  const animateBar = (bar: keyof Progress) => {
    const targets: Record<keyof Progress, number> = { frontend: 85, backend: 90, devops: 55, database: 80 };
    const target = targets[bar];
    let cur = 0;
    const step = target / (2500 / 16);
    const tick = () => {
      cur += step;
      if (cur >= target) { setProgress(p => ({ ...p, [bar]: target })); }
      else { setProgress(p => ({ ...p, [bar]: Math.round(cur) })); requestAnimationFrame(tick); }
    };
    requestAnimationFrame(tick);
  };

  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => {
    if (!isMounted) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      [
        { el: reposRef.current,  target: 14,  suffix: '',  dec: 0 },
        { el: commitRef.current, target: 2.3, suffix: 'K', dec: 1 },
        { el: prsRef.current,    target: 45,  suffix: '',  dec: 0 },
      ].forEach(({ el, target, suffix, dec }) => {
        if (!el) return;
        const obj = { v: 0 };
        ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true,
          onEnter: () => gsap.to(obj, { v: target, duration: 2, ease: 'power2.out',
            onUpdate: () => { if (el) el.textContent = `${obj.v.toFixed(dec)}${suffix}`; },
          }),
        });
      });
      const cards = [card1Ref.current, card2Ref.current].filter(Boolean);
      gsap.set(cards, { y: 50, opacity: 0 });
      ScrollTrigger.create({ trigger: sectionRef.current, start: 'top 72%', once: true,
        onEnter: () => gsap.to(cards, { y: 0, opacity: 1, duration: 0.85, stagger: 0.15, ease: 'power3.out' }),
      });
    });
    return () => ctx.revert();
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) animateBar(e.target.getAttribute('data-bar') as keyof Progress);
      }),
      { threshold: 0.5 },
    );
    document.querySelectorAll('[data-bar]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [isMounted]);

  const exp = useMemo(() => getExpYears(), []);

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-20 lg:py-24"
      style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-16" data-sr>
          <span className="section-label">About</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            About Me
          </h2>
          <p className="text-base" style={{ color: 'var(--text-muted)' }}>
            {exp}+ years building production retail and e-commerce systems. I specialise in
            clean, maintainable code and love turning complex requirements into elegant solutions.
          </p>
        </div>

        {/* Two column cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Who I Am */}
          <div ref={card1Ref} className="card p-6 sm:p-8 flex flex-col">
            <h3 className="font-display text-lg font-bold mb-5 flex items-center gap-2" style={{ color: 'var(--text)' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)' }}>
                <i className="fas fa-user text-sm" style={{ color: 'var(--accent)' }} />
              </div>
              Who I Am
            </h3>

            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
              I'm Sathish Kumar — a Senior Full Stack Developer with {exp}+ years building
              ShelfPerks, a production retail operating system used by real merchants across India.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
              I specialise in Angular, React, Node.js, and GraphQL. Currently working directly with
              2497 Inc. as a dedicated hourly resource on the ShelfPerks platform. I write clean,
              well-documented code and communicate proactively throughout every engagement.
            </p>

            {/* Key strengths */}
            <div className="grid grid-cols-2 gap-3 mb-6 flex-1">
              {[
                { icon: 'fas fa-layer-group', label: 'Full Stack',       sub: 'Angular · React · Node.js' },
                { icon: 'fas fa-diagram-project', label: 'API Design',   sub: 'GraphQL · REST · Firebase' },
                { icon: 'fas fa-database',    label: 'Databases',         sub: 'MySQL · MongoDB · Redis'  },
                { icon: 'fas fa-clock',       label: 'On-time Delivery',  sub: 'Sprint-based workflow'    },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-3"
                  style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)' }}>
                  <i className={`${s.icon} text-xs mb-1.5`} style={{ color: 'var(--accent)', display: 'block' }} />
                  <div className="font-semibold text-xs mb-0.5" style={{ color: 'var(--text)' }}>{s.label}</div>
                  <div className="text-[11px]" style={{ color: 'var(--text-subtle)' }}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 text-center pt-5"
              style={{ borderTop: '1px solid var(--border)' }}>
              {[
                { ref: reposRef,  label: 'Repos'      },
                { ref: commitRef, label: 'Commits'    },
                { ref: prsRef,    label: 'PRs Merged' },
              ].map(({ ref, label }) => (
                <div key={label}>
                  <div ref={ref} className="font-display text-2xl font-black mb-0.5"
                    style={{ color: 'var(--accent)' }}>0</div>
                  <div className="text-[11px]" style={{ color: 'var(--text-subtle)' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Toolbox */}
          <div ref={card2Ref} className="card p-6 sm:p-8 flex flex-col">
            <h3 className="font-display text-lg font-bold mb-5 flex items-center gap-2" style={{ color: 'var(--text)' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)' }}>
                <i className="fas fa-code text-sm" style={{ color: 'var(--accent)' }} />
              </div>
              My Toolbox
            </h3>

            <div className="space-y-4 mb-6">
              {([
                { key: 'frontend', label: 'Frontend',  clr: '#0d9488' },
                { key: 'backend',  label: 'Backend',   clr: 'var(--accent)' },
                { key: 'database', label: 'Database',  clr: '#10b981' },
                { key: 'devops',   label: 'DevOps',    clr: '#0f766e' },
              ] as const).map(({ key, label, clr }) => (
                <div key={key} data-bar={key}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{label}</span>
                    <span className="text-xs font-semibold tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {progress[key]}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-hover)' }}>
                    <div className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${progress[key]}%`, background: clr }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['Angular','React','Next.js','Node.js','NestJS','TypeScript','GraphQL','Firebase','MySQL','MongoDB'].map(t => (
                <span key={t} className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                  style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  {t}
                </span>
              ))}
            </div>

            {/* GitHub link */}
            <div className="mt-auto pt-5" style={{ borderTop: '1px solid var(--border)' }}>
              <a href="https://github.com/angularsathish" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium transition-opacity hover:opacity-75"
                style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
                <i className="fab fa-github text-lg" style={{ color: 'var(--accent)' }} />
                github.com/angularsathish
                <i className="fas fa-arrow-up-right-from-square text-xs ml-auto" style={{ color: 'var(--text-subtle)' }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
