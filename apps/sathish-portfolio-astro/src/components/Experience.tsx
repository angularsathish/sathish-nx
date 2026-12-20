const JOBS = [
  {
    id: 1,
    current: true,
    role: 'Full Stack Developer',
    company: 'ShelfPerks / 2497 Inc.',
    sub: 'ShelfPerks India Private Limited · Chennai',
    period: 'May 2026 — Present',
    type: 'Direct · Hourly engagement',
    about: 'ShelfPerks is a retail "Store Operating System" developed by 2497 Inc. that combines point-of-sale (POS), inventory management, e-commerce storefronts, and payments into one unified platform.',
    points: [
      'Build and maintain core POS, inventory, and e-commerce modules of the platform',
      'Develop merchant-facing admin interfaces and customer-facing storefronts using Angular and React',
      'Design and consume GraphQL and REST APIs integrated with Firebase, MySQL, and MongoDB',
      'Implement payment processing flows, purchase orders, quotations, and return/exchange workflows',
      'Deliver real-time notification systems and business analytics dashboards',
    ],
    tech: ['Angular', 'React', 'Next.js', 'Node.js', 'GraphQL', 'Firebase', 'MySQL', 'MongoDB'],
    color: '#059669',
  },
  {
    id: 2,
    current: false,
    role: 'Full Stack Developer',
    company: 'Actech Software Pvt Ltd',
    sub: 'Puducherry, India',
    period: 'Apr 2018 — Apr 2026',
    type: 'Full-time · 8 years',
    about: 'Worked as the primary developer on the ShelfPerks retail platform under a tie-up arrangement with Actech Software. Responsible for end-to-end development of merchant and client-facing applications.',
    points: [
      'Architected and built the full ShelfPerks e-commerce platform from the ground up',
      'Built scalable REST APIs and GraphQL services managing Firebase, MySQL, and MongoDB',
      'Implemented payment gateway integrations, gift cards, and points-based loyalty programs',
      'Developed comprehensive analytics dashboards for inventory, sales, and customer insights',
      'Maintained and enhanced the platform continuously over 8 years of production usage',
    ],
    tech: ['Angular', 'React', 'Node.js', 'NestJS', 'GraphQL', 'REST API', 'Firebase', 'MySQL', 'MongoDB', 'TypeScript'],
    color: '#0d9488',
  },
];

import { getExpYears } from '../utils/experience';

export default function Experience() {
  const exp = getExpYears();
  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24"
      style={{ background: 'var(--bg-alt)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-16" data-sr>
          <span className="section-label">Career</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            Work Experience
          </h2>
          <p className="text-base" style={{ color: 'var(--text-muted)' }}>
            {exp}+ years dedicated to building ShelfPerks — a production retail operating system — first
            through Actech Software, now directly with 2497 Inc.
          </p>
        </div>

        {/* Equal-height grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {JOBS.map((job, i) => (
            <div key={job.id} className="h-full" data-sr data-sr-delay={String(i + 1)}>
              <div className="card h-full flex flex-col overflow-hidden"
                style={{ borderTop: `3px solid ${job.color}` }}>
                <div className="p-5 sm:p-7 flex flex-col h-full">

                  {/* Badge + period */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      {/* Dot */}
                      <div className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{
                          borderColor: job.color,
                          border: `2px solid ${job.color}`,
                          background: job.current ? job.color : 'transparent',
                          boxShadow: job.current ? `0 0 0 4px ${job.color}25` : 'none',
                        }} />
                      {job.current && (
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full font-bold"
                          style={{ background: 'var(--accent-bg)', color: 'var(--accent)', border: '1px solid var(--accent-border)' }}>
                          Current
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-xs font-semibold px-3 py-1.5 rounded-lg flex-shrink-0"
                      style={{ background: `${job.color}12`, color: job.color, border: `1px solid ${job.color}25` }}>
                      {job.period}
                    </div>
                  </div>

                  {/* Role + company */}
                  <div className="mb-4">
                    <h3 className="font-display text-lg font-bold mb-0.5" style={{ color: 'var(--text)' }}>
                      {job.role}
                    </h3>
                    <p className="font-semibold text-sm" style={{ color: job.color }}>{job.company}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-subtle)' }}>
                      {job.sub} · {job.type}
                    </p>
                  </div>

                  {/* About */}
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                    {job.about}
                  </p>

                  {/* Points — flex-1 to fill remaining height */}
                  <ul className="space-y-2 mb-5 flex-1">
                    {job.points.map((p, pi) => (
                      <li key={pi} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                        <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: job.color }} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags — always at bottom */}
                  <div className="flex flex-wrap gap-2 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                    {job.tech.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium"
                        style={{ background: 'var(--bg-hover)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
