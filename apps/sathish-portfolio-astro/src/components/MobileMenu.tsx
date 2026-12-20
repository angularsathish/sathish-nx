import { useState } from 'react';

const LINKS = [
  { href: '#about',      label: 'About'      },
  { href: '#experience', label: 'Experience' },
  { href: '#skills',     label: 'Skills'     },
  { href: '#projects',   label: 'Projects'   },
  { href: '#pricing',    label: 'Pricing'    },
  { href: '#contact',    label: 'Contact'    },
  { href: '/resume',     label: 'Resume'     },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  const go = (href: string) => {
    setOpen(false);
    if (!href.startsWith('#')) { window.location.href = href; return; }
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    const lenis = (window as any).__lenis;
    lenis ? lenis.scrollTo(el, { offset: -80, duration: 1.3 })
          : window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
        className="w-9 h-9 flex items-center justify-center rounded-xl transition-all"
        style={{
          background: open ? 'var(--bg-hover)' : 'transparent',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
          cursor: 'pointer',
        }}
      >
        <i className={`fas ${open ? 'fa-times' : 'fa-bars'} text-base`} />
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0"
          style={{
            background: 'var(--bg-card)',
            borderBottom: '1px solid var(--border)',
            boxShadow: 'var(--shadow-md)',
          }}>
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {LINKS.map(l => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
                style={{ color: 'var(--text-muted)', background: 'transparent', border: 'none', cursor: 'pointer', width: '100%' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-hover)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'; }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
