import { useState, useEffect } from 'react';

const TESTIMONIALS = [
  {
    id: 1,
    avatar: '/img/karthik.jpg',
    initials: 'KV',
    name: 'Karthik Velappan',
    role: 'Co-founder & CPTO, 2497 Inc. · Director, ShelfPerks India Pvt. Ltd.',
    quote:
      "Sathish has been instrumental in building ShelfPerks from the ground up. His expertise across Angular, React, and Node.js — combined with his ability to own complex features end-to-end — has been critical to our platform's success over the years.",
    rating: 5,
    color: '#059669',
  },
  {
    id: 2,
    avatar: '/img/zargy.jpg',
    initials: 'ZA',
    name: 'Zargy Myint Aung',
    role: 'Co-founder & COO, 2497 Inc. · Director, ShelfPerks India Pvt. Ltd.',
    quote:
      'Working directly with Sathish on the ShelfPerks platform has been a great experience. He consistently delivers on time, communicates clearly, and writes code that is maintainable and scalable. He has been a core part of our product journey.',
    rating: 5,
    color: '#0d9488',
  },
  {
    id: 3,
    avatar: '/img/joseph.jpg',
    initials: 'JC',
    name: 'Joseph Christopher',
    role: 'Managing Director, ACTECH Software · COO, Decision Minds',
    quote:
      'Sathish joined Actech and immediately took full ownership of the ShelfPerks retail platform. Over 8 years he architected and delivered the entire system — from POS and inventory to e-commerce storefronts — with remarkable consistency and quality.',
    rating: 5,
    color: '#047857',
  },
];

const Testimonials = () => {
  const [visible, setVisible] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          const id = parseInt(e.target.getAttribute('data-tid') || '0');
          setVisible(prev => prev.includes(id) ? prev : [...prev, id]);
        }
      }),
      { threshold: 0.15 },
    );
    document.querySelectorAll('[data-tid]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24"
      style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">

        <div className="text-center mb-12 sm:mb-16" data-sr>
          <span className="section-label">Reviews</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            What Leaders Say
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Directly from the founders and directors I've built ShelfPerks with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              data-tid={t.id}
              className="card p-6 flex flex-col"
              style={{
                opacity: visible.includes(t.id) ? 1 : 0,
                transform: visible.includes(t.id) ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms, background 0.25s, border-color 0.25s`,
                borderTop: `3px solid ${t.color}`,
              }}
            >
              {/* Quote mark */}
              <div className="text-4xl font-black mb-4 leading-none select-none"
                style={{ color: `${t.color}25`, fontFamily: 'Georgia, serif' }}>"</div>

              <p className="text-sm leading-relaxed flex-1 mb-6 italic" style={{ color: 'var(--text-muted)' }}>
                {t.quote}
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }, (_, i) => (
                  <i key={i} className="fas fa-star text-xs" style={{ color: '#f59e0b' }} />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0"
                  style={{ border: `2px solid ${t.color}50` }}>
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm leading-tight" style={{ color: 'var(--text)' }}>
                    {t.name}
                  </div>
                  <div className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--text-subtle)' }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
