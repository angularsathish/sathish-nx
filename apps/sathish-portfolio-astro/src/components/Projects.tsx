import { useState, useRef } from 'react';
import { getExpYears } from '../utils/experience';

interface Project {
  id: number; title: string; role: string; description: string;
  highlights: string[]; image: string; technologies: string[];
  githubUrl: string; color: string; icon: string;
}

const PROJECTS: Project[] = [
  {
    id: 1, title: 'ShelfPerks POS', role: 'Lead Developer',
    description: 'Point-of-sale system for retail stores — handles transactions, cash management, receipt printing, and real-time inventory sync.',
    highlights: [
      'Real-time inventory deduction on each sale via GraphQL subscriptions',
      'Offline-first PWA — works without internet and syncs on reconnect',
      'Multi-terminal support with conflict-free concurrent transactions',
    ],
    image: '/img/project1.jpg', technologies: ['Angular','Node.js','GraphQL','Firebase','MySQL'],
    githubUrl: '#', icon: 'fas fa-cash-register', color: '#059669',
  },
  {
    id: 2, title: 'ShelfPerks Storefront', role: 'Full Stack Developer',
    description: 'Customer-facing e-commerce storefront with product catalogue, cart, checkout, order tracking, and loyalty points redemption.',
    highlights: [
      'Next.js SSR for instant page loads and SEO-optimised product pages',
      'Integrated gift cards, coupon codes, and points-based loyalty system',
      'Real-time stock availability shown directly on product pages',
    ],
    image: '/img/project2.jpg', technologies: ['Next.js','React','Node.js','MongoDB','TypeScript'],
    githubUrl: '#', icon: 'fas fa-store', color: '#0d9488',
  },
  {
    id: 3, title: 'Merchant Admin Panel', role: 'Full Stack Developer',
    description: 'Comprehensive back-office dashboard — inventory management, purchase orders, supplier management, and reporting.',
    highlights: [
      'Bulk import/export of product catalogue via Excel and CSV',
      'Purchase order and quotation workflows with approval chain',
      'Role-based access with store-level permissions for staff',
    ],
    image: '/img/project3.jpg', technologies: ['Angular','NestJS','GraphQL','MySQL','TypeScript'],
    githubUrl: '#', icon: 'fas fa-chart-bar', color: '#047857',
  },
  {
    id: 4, title: 'Analytics Dashboard', role: 'Full Stack Developer',
    description: 'Business intelligence dashboard — visualises sales trends, inventory health, customer behaviour, and staff performance in real time.',
    highlights: [
      'Interactive charts with drill-down by store, category, or date range',
      'Automated daily/weekly email reports with key performance metrics',
      'Custom widget layout persisted per user role',
    ],
    image: '/img/project4.jpg', technologies: ['React','Node.js','Firebase','TypeScript','REST API'],
    githubUrl: '#', icon: 'fas fa-chart-line', color: '#10b981',
  },
  {
    id: 5, title: 'Payment Gateway', role: 'Backend Developer',
    description: 'Unified payment processing layer supporting multiple providers — credit/debit cards, UPI, wallets, and cash with full reconciliation.',
    highlights: [
      'Webhook-driven order fulfilment with idempotent retry logic',
      'Split payment support (partial cash + card in one transaction)',
      'Daily settlement reconciliation with variance alerts',
    ],
    image: '/img/project5.jpg', technologies: ['Node.js','NestJS','MySQL','REST API','TypeScript'],
    githubUrl: '#', icon: 'fas fa-credit-card', color: '#0f766e',
  },
  {
    id: 6, title: 'Notification Engine', role: 'Full Stack Developer',
    description: 'Real-time push notification system for in-app alerts, low-stock warnings, payment confirmations, and order updates.',
    highlights: [
      'Firebase Cloud Messaging for web and mobile push delivery',
      'Template-driven notifications with merchant-customisable content',
      'Delivery tracking with read receipts and retry on failure',
    ],
    image: '/img/project6.jpg', technologies: ['Node.js','Firebase','React','MongoDB','TypeScript'],
    githubUrl: '#', icon: 'fas fa-bell', color: '#14b8a6',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * 5,
      y:  ((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) * 5,
    });
  };

  return (
    <div data-sr data-sr-delay={String((index % 3) + 1)} className="h-full" style={{ perspective: '1200px' }}>
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
        className="card overflow-hidden h-full flex flex-col"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(0)`,
          transition: hovered ? 'transform 0.1s ease' : 'transform 0.65s cubic-bezier(0.22,1,0.36,1)',
          willChange: 'transform',
          boxShadow: hovered ? `0 16px 48px ${project.color}20` : 'var(--shadow)',
          borderColor: hovered ? `${project.color}30` : 'var(--border)',
        }}
      >
        {/* Image */}
        <div className="overflow-hidden h-44 relative flex-shrink-0">
          <img src={project.image} alt={project.title}
            className="w-full h-full object-cover"
            style={{ transform: hovered ? 'scale(1.07)' : 'scale(1)', transition: 'transform 0.6s ease' }} />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, var(--bg-card) 0%, transparent 60%)' }} />
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono"
            style={{ background: 'var(--bg-card)', border: `1px solid ${project.color}30`, color: project.color }}>
            {project.role}
          </div>
          <div className="absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--bg-card)', border: `1px solid ${project.color}30` }}>
            <i className={`${project.icon} text-sm`} style={{ color: project.color }} />
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display text-lg font-bold mb-2" style={{ color: 'var(--text)' }}>
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
            {project.description}
          </p>
          <ul className="space-y-1.5 mb-4 flex-1">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color }} />
                {h}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.map(tech => (
              <span key={tech} className="px-2 py-0.5 rounded text-[11px] font-mono font-medium"
                style={{ color: project.color, background: `${project.color}0e`, border: `1px solid ${project.color}28` }}>
                {tech}
              </span>
            ))}
          </div>
          <div className="pt-3" style={{ borderTop: '1px solid var(--border)' }}>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--text-subtle)' }}>
              <i className="fab fa-github" /> Source
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const exp = getExpYears();
  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24"
      style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-12 sm:mb-16" data-sr>
          <span className="section-label">Work</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            Featured Projects
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Production modules from the ShelfPerks retail platform — built, owned, and
            maintained over {exp}+ years of continuous development.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PROJECTS.slice(0, 3).map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
