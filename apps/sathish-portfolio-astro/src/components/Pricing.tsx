const TIERS = [
  {
    id: 1, name: 'Consultation', tagline: 'Quick expert advice',
    rate: '₹625', per: '/ hour', min: 'Minimum 2 hours',
    popular: false, color: '#0ea5e9',
    cta: 'Book a Call', ctaHref: '#contact',
    features: [
      'Technical architecture review',
      'Code audit & best practices',
      'Technology stack decisions',
      'Performance & security advice',
      'One-on-one video call',
      'Written summary provided',
    ],
    best: 'Quick decisions, audits, second opinions',
  },
  {
    id: 2, name: 'Part-time', tagline: 'Ongoing development',
    rate: '₹50,000', per: '/ month', min: '~80 hrs · ₹625/hr',
    popular: true, color: '#10b981',
    cta: 'Get Started', ctaHref: '#contact',
    features: [
      'Everything in Consultation',
      '20 hrs / week availability',
      'Sprint-based delivery',
      'Weekly progress check-ins',
      'Full-stack feature development',
      'Bug fixes & code reviews',
      'Git-based workflow',
    ],
    best: 'Ongoing product features & improvements',
  },
  {
    id: 3, name: 'Full-time', tagline: 'Dedicated resource',
    rate: '₹1,00,000', per: '/ month', min: '~160 hrs · ₹625/hr',
    popular: false, color: '#8b5cf6',
    cta: "Let's Talk", ctaHref: '#contact',
    features: [
      'Everything in Part-time',
      '40 hrs / week availability',
      'Full product ownership',
      'Architecture decisions',
      'Team mentoring & reviews',
      'Long-term commitment',
      'Priority response time',
    ],
    best: 'Full-time engineering team member',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24"
      style={{ background: 'var(--bg-alt)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16" data-sr>
          <span className="section-label">Hire Me</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            Simple, Transparent Pricing
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            One rate — <strong style={{ color: 'var(--accent)' }}>₹625/hour</strong> — packaged into three flexible engagement models.
            All work delivered with clean code, documentation, and timely communication.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {TIERS.map((tier, i) => (
            <div
              key={tier.id}
              data-sr data-sr-delay={String(i + 1)}
              className="relative rounded-2xl overflow-hidden flex flex-col"
              style={
                tier.popular
                  ? { background: 'var(--bg-card)', border: `2px solid ${tier.color}`, boxShadow: `0 12px 40px ${tier.color}22` }
                  : { background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }
              }
            >
              {/* Popular banner */}
              {tier.popular && (
                <div className="text-center py-2 text-xs font-bold tracking-widest uppercase"
                  style={{ background: tier.color, color: '#fff', letterSpacing: '.1em' }}>
                  ⭐ Most Popular
                </div>
              )}

              <div className="p-6 sm:p-8 flex flex-col flex-1">
                {/* Name & tagline */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `${tier.color}15` }}>
                      <i className={`fas ${tier.id===1?'fa-comments':tier.id===2?'fa-laptop-code':'fa-users'} text-xs`}
                        style={{ color: tier.color }} />
                    </div>
                    <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text)' }}>{tier.name}</h3>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{tier.tagline}</p>
                </div>

                {/* Rate */}
                <div className="mb-1">
                  <span className="font-display font-black" style={{ fontSize: '2rem', color: 'var(--text)' }}>
                    {tier.rate}
                  </span>
                  <span className="text-sm font-medium ml-1" style={{ color: 'var(--text-muted)' }}>{tier.per}</span>
                </div>
                <p className="font-mono text-xs mb-6" style={{ color: 'var(--text-subtle)' }}>{tier.min}</p>

                {/* CTA */}
                <a href={tier.ctaHref}
                  className="block text-center py-3 rounded-xl font-semibold text-sm mb-6 transition-all"
                  style={
                    tier.popular
                      ? { background: tier.color, color: '#fff', boxShadow: `0 4px 14px ${tier.color}40` }
                      : { background: `${tier.color}10`, color: tier.color, border: `1.5px solid ${tier.color}35` }
                  }
                  onMouseEnter={e => {
                    if (tier.popular) {
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 6px 20px ${tier.color}55`;
                    } else {
                      (e.currentTarget as HTMLAnchorElement).style.background = `${tier.color}18`;
                    }
                  }}
                  onMouseLeave={e => {
                    if (tier.popular) {
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 4px 14px ${tier.color}40`;
                    } else {
                      (e.currentTarget as HTMLAnchorElement).style.background = `${tier.color}10`;
                    }
                  }}
                >
                  {tier.cta}
                </a>

                <div className="mb-5" style={{ borderTop: '1px solid var(--border)' }} />

                {/* Features */}
                <ul className="space-y-3 flex-1">
                  {tier.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                      <i className="fas fa-check mt-0.5 text-xs flex-shrink-0" style={{ color: tier.color }} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Best for */}
                <div className="mt-6 pt-5 text-xs" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-subtle)' }}>
                  <span className="font-semibold" style={{ color: 'var(--text-muted)' }}>Best for: </span>
                  {tier.best}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-sm mt-10" style={{ color: 'var(--text-subtle)' }} data-sr>
          All engagements start with a free 30-min discovery call. &nbsp;
          <a href="#contact" className="font-semibold" style={{ color: 'var(--accent)' }}>
            Reach out to get started →
          </a>
        </p>
      </div>
    </section>
  );
}
