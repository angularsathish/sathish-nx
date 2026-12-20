const CATEGORIES = [
  {
    icon: 'fas fa-layer-group',
    label: 'Frontend',
    color: '#0d9488',
    skills: [
      { name: 'React',        icon: 'fab fa-react'               },
      { name: 'Angular',      icon: 'fab fa-angular'             },
      { name: 'TypeScript',   icon: 'fas fa-code'                },
      { name: 'JavaScript',   icon: 'fab fa-js'                  },
      { name: 'Next.js',      icon: 'fas fa-bolt'                },
      { name: 'Astro',        icon: 'fas fa-star'                },
      { name: 'Tailwind CSS', icon: 'fas fa-paint-brush'         },
      { name: 'GSAP',         icon: 'fas fa-wand-magic-sparkles' },
    ],
  },
  {
    icon: 'fas fa-server',
    label: 'Backend',
    color: '#10b981',
    skills: [
      { name: 'Node.js',      icon: 'fab fa-node-js'          },
      { name: 'NestJS',       icon: 'fas fa-crow'             },
      { name: 'Express',      icon: 'fas fa-route'            },
      { name: 'GraphQL',      icon: 'fas fa-diagram-project'  },
      { name: 'REST API',     icon: 'fas fa-plug'             },
      { name: 'JWT / OAuth2', icon: 'fas fa-key'              },
    ],
  },
  {
    icon: 'fas fa-database',
    label: 'Database',
    color: '#059669',
    skills: [
      { name: 'MongoDB',    icon: 'fas fa-leaf'     },
      { name: 'MySQL',      icon: 'fas fa-database' },
      { name: 'Firebase',   icon: 'fas fa-fire'     },
      { name: 'PostgreSQL', icon: 'fas fa-database' },
      { name: 'Redis',      icon: 'fas fa-bolt'     },
    ],
  },
  {
    icon: 'fas fa-cloud',
    label: 'DevOps & Cloud',
    color: '#0f766e',
    skills: [
      { name: 'Docker',  icon: 'fab fa-docker'  },
      { name: 'AWS',     icon: 'fab fa-aws'     },
      { name: 'CI / CD', icon: 'fas fa-infinity'},
      { name: 'Git',     icon: 'fab fa-git-alt' },
      { name: 'Linux',   icon: 'fab fa-linux'   },
    ],
  },
  {
    icon: 'fas fa-shield-halved',
    label: 'Architecture',
    color: '#047857',
    skills: [
      { name: 'System Design', icon: 'fas fa-sitemap'    },
      { name: 'Microservices', icon: 'fas fa-cubes'      },
      { name: 'Performance',   icon: 'fas fa-gauge-high' },
      { name: 'Security',      icon: 'fas fa-lock'       },
      { name: 'Open Source',   icon: 'fab fa-github'     },
    ],
  },
];

import { getExpYears } from '../utils/experience';

export default function Skills() {
  const exp = getExpYears();
  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24"
      style={{ background: 'var(--bg-alt)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16" data-sr>
          <span className="section-label">Technical Stack</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            Skills &amp; Expertise
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            {exp}+ years of hands-on experience across the full stack — from pixel-perfect frontends
            to scalable backend services and cloud infrastructure.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.label}
              data-sr data-sr-delay={String(i + 1)}
              className="card p-5 sm:p-6"
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${cat.color}30`;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${cat.color}12`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow)';
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${cat.color}12`, border: `1px solid ${cat.color}30` }}>
                  <i className={`${cat.icon} text-sm`} style={{ color: cat.color }} />
                </div>
                <h3 className="font-display font-bold text-sm uppercase tracking-wider"
                  style={{ color: cat.color, letterSpacing: '0.07em' }}>
                  {cat.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(s => (
                  <div key={s.name}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105"
                    style={{
                      background: `${cat.color}0a`,
                      border: `1px solid ${cat.color}1f`,
                      color: 'var(--text-muted)',
                    }}>
                    <i className={`${s.icon} text-[10px]`} style={{ color: cat.color }} />
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4" data-sr>
          {[
            { v: `${exp}+`, l: 'Years Experience', c: '#059669' },
            { v: '5',    l: 'Core Frameworks',  c: '#0ea5e9' },
            { v: '3',    l: 'Database Systems', c: '#10b981' },
            { v: '100%', l: 'TypeScript Typed', c: '#8b5cf6' },
          ].map(s => (
            <div key={s.l} className="card p-4 text-center">
              <div className="font-display text-2xl font-black mb-1" style={{ color: s.c }}>{s.v}</div>
              <div className="text-xs" style={{ color: 'var(--text-subtle)' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
