import { useState, useEffect, useRef, type CSSProperties } from 'react';

const ACCENTS = [
  { id: 'emerald', label: 'Emerald', color: '#059669' },
  { id: 'blue',    label: 'Blue',    color: '#2563eb' },
  { id: 'purple',  label: 'Purple',  color: '#7c3aed' },
  { id: 'rose',    label: 'Rose',    color: '#e11d48' },
  { id: 'orange',  label: 'Orange',  color: '#ea580c' },
  { id: 'cyan',    label: 'Cyan',    color: '#0891b2' },
];

const BG_LIGHT = [
  { id: 'default', label: 'White', color: '#ffffff' },
  { id: 'warm',    label: 'Warm',  color: '#fdfbf7' },
  { id: 'cool',    label: 'Cool',  color: '#f8faff' },
  { id: 'stone',   label: 'Stone', color: '#f5f5f4' },
];

const BG_DARK = [
  { id: 'default', label: 'Zinc',    color: '#09090b' },
  { id: 'slate',   label: 'Slate',   color: '#0d1117' },
  { id: 'navy',    label: 'Navy',    color: '#070d1a' },
  { id: 'neutral', label: 'Neutral', color: '#0a0a0a' },
];

const FONT_SIZES = [
  { id: 'sm', label: 'S', title: 'Small'  },
  { id: 'md', label: 'M', title: 'Medium' },
  { id: 'lg', label: 'L', title: 'Large'  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', margin: '0 0 .5rem 0', letterSpacing: '.02em' }}>
      {children}
    </p>
  );
}

export default function ThemeSettings() {
  const [open, setOpen]       = useState(false);
  const [accent, setAccent]   = useState('emerald');
  const [fontSize, setFontSize] = useState('md');
  const [isDark, setIsDark]   = useState(false);
  const [bgLight, setBgLight] = useState('default');
  const [bgDark, setBgDark]   = useState('default');
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAccent(localStorage.getItem('sk-accent') || 'emerald');
    setFontSize(localStorage.getItem('sk-font-size') || 'md');
    setBgLight(localStorage.getItem('sk-bg-light') || 'default');
    setBgDark(localStorage.getItem('sk-bg-dark') || 'default');
    setIsDark(document.documentElement.classList.contains('dark'));

    const obs = new MutationObserver(() =>
      setIsDark(document.documentElement.classList.contains('dark'))
    );
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  function applyAccent(id: string) {
    setAccent(id);
    localStorage.setItem('sk-accent', id);
    if (id === 'emerald') document.documentElement.removeAttribute('data-accent');
    else document.documentElement.setAttribute('data-accent', id);
  }

  function applyFontSize(id: string) {
    setFontSize(id);
    localStorage.setItem('sk-font-size', id);
    if (id === 'md') document.documentElement.removeAttribute('data-font-size');
    else document.documentElement.setAttribute('data-font-size', id);
  }

  function applyBg(id: string) {
    if (isDark) {
      setBgDark(id);
      localStorage.setItem('sk-bg-dark', id);
      if (id === 'default') document.documentElement.removeAttribute('data-bg-dark');
      else document.documentElement.setAttribute('data-bg-dark', id);
    } else {
      setBgLight(id);
      localStorage.setItem('sk-bg-light', id);
      if (id === 'default') document.documentElement.removeAttribute('data-bg-light');
      else document.documentElement.setAttribute('data-bg-light', id);
    }
  }

  const bgOptions = isDark ? BG_DARK : BG_LIGHT;
  const activeBg  = isDark ? bgDark  : bgLight;

  const dividerStyle: CSSProperties = {
    borderTop: '1px solid var(--border)',
    margin: '0.875rem 0',
  };

  return (
    <div ref={wrapRef} style={{ position: 'fixed', bottom: 'calc(1.5rem + 56px + 10px)', right: '1.5rem', zIndex: 60, width: 56 }}>

      {/* ── Panel ── */}
      {open && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 10px)',
          right: 0,
          width: 272,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          boxShadow: 'var(--shadow-lg)',
          padding: '1.125rem',
          animation: 'ts-fade-up .18s ease both',
        }}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.875rem' }}>
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>
              Appearance
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close settings"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-subtle)', padding: '2px 4px', borderRadius: 6, lineHeight: 1 }}
            >
              <i className="fas fa-xmark" style={{ fontSize: 13 }} />
            </button>
          </div>

          {/* Accent Color */}
          <SectionLabel>Accent Color</SectionLabel>
          <div style={{ display: 'flex', gap: 8, marginBottom: 0 }}>
            {ACCENTS.map(a => (
              <button
                key={a.id}
                onClick={() => applyAccent(a.id)}
                title={a.label}
                aria-pressed={accent === a.id}
                style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: a.color,
                  border: accent === a.id ? '3px solid var(--text)' : '3px solid transparent',
                  outline: accent === a.id ? `2px solid ${a.color}` : 'none',
                  outlineOffset: 1,
                  cursor: 'pointer', padding: 0, flexShrink: 0,
                  transition: 'transform .15s, outline .15s, border-color .15s',
                  transform: accent === a.id ? 'scale(1.15)' : 'scale(1)',
                }}
              />
            ))}
          </div>

          <div style={dividerStyle} />

          {/* Background Color */}
          <SectionLabel>Background</SectionLabel>
          <div style={{ display: 'flex', gap: 8 }}>
            {bgOptions.map(b => (
              <button
                key={b.id}
                onClick={() => applyBg(b.id)}
                title={b.label}
                aria-pressed={activeBg === b.id}
                style={{
                  width: 44, height: 28, borderRadius: 8,
                  background: b.color,
                  border: activeBg === b.id
                    ? '2px solid var(--accent)'
                    : '2px solid var(--border-strong)',
                  cursor: 'pointer', padding: 0, flexShrink: 0,
                  transition: 'transform .15s, border-color .15s',
                  transform: activeBg === b.id ? 'scale(1.08)' : 'scale(1)',
                  boxShadow: activeBg === b.id ? '0 0 0 2px var(--accent-bg)' : 'none',
                }}
              />
            ))}
          </div>

          <div style={dividerStyle} />

          {/* Font Size */}
          <SectionLabel>Font Size</SectionLabel>
          <div style={{ display: 'flex', gap: 6 }}>
            {FONT_SIZES.map(f => {
              const active = fontSize === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => applyFontSize(f.id)}
                  title={f.title}
                  aria-pressed={active}
                  style={{
                    flex: 1, padding: '5px 0', borderRadius: 8,
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                    background: active ? 'var(--accent-bg)' : 'var(--bg-hover)',
                    color: active ? 'var(--accent)' : 'var(--text-muted)',
                    fontWeight: 700, cursor: 'pointer',
                    fontSize: f.id === 'sm' ? 11 : f.id === 'md' ? 13 : 16,
                    transition: 'background .15s, border-color .15s, color .15s',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* ── Trigger button — same 56×56 as BackToTop ── */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="Appearance settings"
        aria-expanded={open}
        style={{
          width: 56, height: 56, borderRadius: '50%',
          background: open ? 'var(--accent)' : 'var(--bg-card)',
          border: '1px solid var(--border)',
          color: open ? '#fff' : 'var(--text-muted)',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-md)',
          transition: 'background .2s, transform .25s, border-color .2s, color .2s',
          transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
          padding: 0,
        }}
      >
        <i className="fas fa-sliders" style={{ fontSize: 16 }} />
      </button>
    </div>
  );
}
