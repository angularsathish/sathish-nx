// src/components/ResumeMobileView.tsx
import React from 'react';
import type { SidebarTheme } from './ResumePDF2Page';
import { getExpYears } from '../utils/experience';

type TemplateType = '1-page' | '2-page';

/* ─── Shared data ───────────────────────────────────────────────────── */
const SKILLS_1P = ['TypeScript','JavaScript','Angular','React','Next.js','Node.js','NestJS','GraphQL','REST API','Firebase','MySQL','MongoDB','Git','Tailwind CSS'];

const TECH_BARS = [
  { name: 'Angular',         level: 90 },
  { name: 'React / Next.js', level: 88 },
  { name: 'Node.js',         level: 90 },
  { name: 'NestJS',          level: 82 },
  { name: 'TypeScript',      level: 90 },
  { name: 'GraphQL',         level: 80 },
  { name: 'Firebase',        level: 88 },
  { name: 'MySQL',           level: 78 },
  { name: 'MongoDB',         level: 82 },
];

const JOBS = [
  {
    role: 'Full Stack Developer',
    company: 'ShelfPerks / 2497 Inc.',
    sub: 'ShelfPerks India Private Limited · Chennai',
    period: 'May 2026 — Present',
    current: true,
    points: [
      'Build & maintain POS, inventory and e-commerce modules of the ShelfPerks platform.',
      'Develop merchant-facing admin interfaces and customer storefronts using Angular and React.',
      'Design and consume GraphQL & REST APIs integrated with Firebase, MySQL, and MongoDB.',
      'Implement payment processing, PO, quotations and return/exchange workflows.',
      'Deliver real-time notification systems and business analytics dashboards.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Actech Software Pvt Ltd',
    sub: 'Puducherry, India · Full-time',
    period: 'Apr 2018 — Apr 2026',
    current: false,
    points: [
      'Architected the full ShelfPerks e-commerce platform from the ground up.',
      'Built scalable REST & GraphQL APIs on Firebase, MySQL, and MongoDB.',
      'Implemented payment gateway integrations, gift cards & loyalty programs.',
      'Developed analytics dashboards for inventory, sales and customer insights.',
      'Maintained and enhanced the platform over 8 years of production usage.',
    ],
  },
];

const PROJECTS = [
  { title: 'ShelfPerks POS',        tech: 'Angular · Node.js · GraphQL · Firebase · MySQL',  points: ['Offline-first PWA with real-time inventory deduction per sale.', 'Multi-terminal with conflict-free concurrent transactions.', 'Barcode scanning & receipt printing integration.'] },
  { title: 'ShelfPerks Storefront', tech: 'Next.js · React · Node.js · MongoDB · TypeScript', points: ['SSR for instant page loads and SEO-optimised product pages.', 'Gift cards, coupon codes & points-based loyalty system.', 'Real-time stock availability shown on product pages.'] },
  { title: 'Merchant Admin Panel',  tech: 'Angular · NestJS · GraphQL · MySQL · TypeScript',  points: ['PO & quotation workflows with approval chain.', 'Bulk catalogue import/export via Excel and CSV.', 'Role-based access with store-level permissions for staff.'] },
  { title: 'Analytics Dashboard',   tech: 'React · Node.js · Firebase · TypeScript',          points: ['Drill-down charts by store, category, or date range.', 'Automated daily/weekly email reports with KPIs.', 'Real-time sales tracking & low-stock alerts.'] },
];

const SOFT_SKILLS = [
  ['Team Collaboration', '90/100'], ['Problem Solving', '92/100'],
  ['Leadership', '85/100'],         ['Communication', '88/100'],
  ['Creative Thinking', '90/100'],  ['Time Management', '87/100'],
];

/* ─── Sidebar theme colours ─────────────────────────────────────────── */
const SIDEBAR_THEMES = {
  green: { bg: '#065f46', track: '#047857', fill: '#34d399', title: '#6ee7b7', text: '#d1fae5', label: '#6ee7b7', value: '#a7f3d0', divider: '#047857' },
  navy:  { bg: '#0f2d52', track: '#1e3a5f', fill: '#60a5fa', title: '#93c5fd', text: '#bfdbfe', label: '#93c5fd', value: '#bfdbfe', divider: '#1e3a5f' },
  slate: { bg: '#1e293b', track: '#334155', fill: '#10b981', title: '#34d399', text: '#e2e8f0', label: '#10b981', value: '#cbd5e1', divider: '#334155' },
};

/* ══════════════════════════════════════════════════════════════════════
   1-PAGE TEMPLATE
══════════════════════════════════════════════════════════════════════ */
const OnePageResume = () => {
  const exp = getExpYears();

  return (
    <div style={{ width: 794, height: 1123, background: '#fff', overflow: 'hidden',
      boxShadow: '0 4px 28px rgba(0,0,0,.18)', display: 'flex', flexDirection: 'column',
      padding: '28px 32px 24px', fontFamily: 'Helvetica, Arial, sans-serif', color: '#0f172a' }}>

      {/* Header */}
      <div style={{ borderBottom: '3px solid #059669', paddingBottom: 10, marginBottom: 11 }}>
        <div style={{ fontSize: 25, fontWeight: 800, color: '#0f172a', marginBottom: 3, lineHeight: 1.1 }}>Sathish Kumar</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#059669', marginBottom: 7 }}>
          Senior Full Stack Developer  ·  {exp}+ Years Experience
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: 14, rowGap: 1, fontSize: 8.5, color: '#475569' }}>
          <span><i className="fas fa-envelope" style={{ marginRight: 4 }} />sathish.stack@gmail.com</span>
          <span><i className="fas fa-phone" style={{ marginRight: 4 }} />+91 70104 05953</span>
          <span><i className="fas fa-map-marker-alt" style={{ marginRight: 4 }} />Puducherry, India</span>
          <span><i className="fab fa-github" style={{ marginRight: 4 }} />github.com/angularsathish</span>
          <span><i className="fab fa-linkedin" style={{ marginRight: 4 }} />linkedin.com/in/sathish-kumar-184aa962</span>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Section title="Professional Summary">
          <p style={{ fontSize: 10, color: '#374151', lineHeight: 1.65, margin: 0 }}>
            Senior Full Stack Developer with {exp}+ years dedicated to building ShelfPerks — a production retail operating system used by real merchants across India.
            Specialised in Angular, React, Next.js, Node.js, NestJS, and GraphQL. I write clean, maintainable code, communicate proactively, and own features end-to-end from API design to production deployment.
          </p>
        </Section>

        <Section title="Work Experience">
          {JOBS.map((job, i) => (
            <div key={i} style={{ marginBottom: i < JOBS.length - 1 ? 9 : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6, marginBottom: 2 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#0f172a', marginBottom: 1 }}>{job.role}</div>
                  <div style={{ fontSize: 9.5, fontWeight: 700, color: '#059669', marginBottom: 1 }}>{job.company}</div>
                  <div style={{ fontSize: 8.5, color: '#94a3b8' }}>{job.sub}</div>
                </div>
                <span style={{ fontSize: 7.5, fontFamily: 'monospace', fontWeight: 700,
                  color: job.current ? '#059669' : '#475569',
                  background: job.current ? '#f0fdf4' : '#f8fafc',
                  border: `1px solid ${job.current ? '#bbf7d0' : '#e2e8f0'}`,
                  padding: '2px 7px', borderRadius: 4, whiteSpace: 'nowrap', flexShrink: 0 }}>{job.period}</span>
              </div>
              <div style={{ marginTop: 4 }}>
                {job.points.map((pt, pi) => (
                  <div key={pi} style={{ display: 'flex', gap: 7, fontSize: 9.5, color: '#475569', marginBottom: 3, lineHeight: 1.45 }}>
                    <span style={{ color: '#059669', flexShrink: 0 }}>{'>'}</span>{pt}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section title="Key Projects">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {PROJECTS.map((p, i) => (
              <div key={i} style={{ padding: '7px 8px', borderRadius: 4, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: 9.5, fontWeight: 700, color: '#0f172a', marginBottom: 2 }}>{p.title}</div>
                <div style={{ fontSize: 7.5, fontWeight: 700, color: '#059669', marginBottom: 4 }}>{p.tech}</div>
                {p.points.map((pt, pi) => (
                  <div key={pi} style={{ fontSize: 8.5, color: '#475569', marginBottom: 2 }}>• {pt}</div>
                ))}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Technical Skills">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {SKILLS_1P.map(sk => (
              <span key={sk} style={{ fontSize: 8.5, fontFamily: 'monospace', fontWeight: 600,
                padding: '3px 8px', borderRadius: 10, background: '#f0fdf4',
                color: '#065f46', border: '1px solid #bbf7d0' }}>{sk}</span>
            ))}
          </div>
        </Section>

        <Section title="Education">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#0f172a' }}>Bachelor of Computer Science</div>
              <div style={{ fontSize: 8.5, fontWeight: 700, color: '#059669', marginTop: 2 }}>Dr. C.V. Raman University</div>
            </div>
            <div style={{ fontSize: 8.5, color: '#94a3b8' }}>2010 – 2013</div>
          </div>
        </Section>

        <div style={{ marginTop: 'auto', textAlign: 'center', paddingTop: 4, borderTop: '0.5px solid #e5e7eb' }}>
          <div style={{ fontSize: 7, color: '#94a3b8' }}>sathish.dev  ·  sathish.stack@gmail.com  ·  Puducherry, India</div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════════
   2-PAGE TEMPLATE
══════════════════════════════════════════════════════════════════════ */
const TwoPageResume = ({ sidebarTheme = 'green' }: { sidebarTheme?: SidebarTheme }) => {
  const exp = getExpYears();
  const c = SIDEBAR_THEMES[sidebarTheme];

  /* ─ Sidebar sub-components ─ */
  const SBSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: '1.6rem' }}>
      <h3 style={{ fontSize: '.9rem', fontWeight: 700, color: c.title, letterSpacing: '.12em', borderBottom: `1px solid ${c.divider}`, paddingBottom: 8, marginBottom: 12 }}>{title}</h3>
      {children}
    </div>
  );

  const SBItem = ({ label, value }: { label: string; value: string }) => (
    <div style={{ marginBottom: 10 }}>
      <p style={{ fontSize: '.75rem', fontWeight: 700, color: c.label, marginBottom: 2 }}>{label}</p>
      <p style={{ fontSize: '.9rem', color: c.value, wordBreak: 'break-all' }}>{value}</p>
    </div>
  );

  const SkillBar = ({ name, level, note }: { name: string; level: number; note?: string }) => (
    <div style={{ marginBottom: 11 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: '.82rem', fontWeight: 600, color: c.text }}>{name}</span>
        <span style={{ fontSize: '.75rem', color: c.title }}>{note ?? `${level}%`}</span>
      </div>
      <div style={{ background: c.track, borderRadius: 99, height: 6 }}>
        <div style={{ width: `${level}%`, height: 6, borderRadius: 99, background: c.fill }} />
      </div>
    </div>
  );

  /* ─ Content sub-components ─ */
  const CSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: '1.5rem' }}>
      <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', letterSpacing: '.07em', borderBottom: '2px solid #059669', paddingBottom: 7, marginBottom: 14 }}>{title.toUpperCase()}</h2>
      {children}
    </div>
  );

  /* ─ Common page shell styles — fixed A4 size ─ */
  const pageWrapSty: React.CSSProperties = { display: 'flex', flexDirection: 'row', width: 794, height: 1123, background: '#fff', overflow: 'hidden', boxShadow: '0 4px 28px rgba(0,0,0,.18)' };
  const sbSty: React.CSSProperties = { background: c.bg, color: c.text, padding: '1.5rem 1.2rem', width: '35%', flexShrink: 0, display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'hidden' };
  const mainSty: React.CSSProperties = { flex: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'hidden' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: 794 }}>

      {/* ═══ PAGE 1 ═══ */}
      <div style={pageWrapSty}>

        {/* Sidebar P1 */}
        <div style={sbSty}>
          {/* Name */}
          <div style={{ marginBottom: '1.75rem', paddingBottom: '1.25rem', borderBottom: `1px solid ${c.divider}` }}>
            <div style={{ fontSize: '.72rem', fontWeight: 700, color: c.title, letterSpacing: '.14em', marginBottom: 7 }}>FULL STACK DEVELOPER</div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f0fdf4', lineHeight: 1.15 }}>SATHISH<br />KUMAR</h1>
            <div style={{ width: 36, height: 3, background: c.fill, borderRadius: 2, marginTop: 10 }} />
          </div>

          <SBSection title="CONTACT">
            <SBItem label="EMAIL"    value="sathish.stack@gmail.com" />
            <SBItem label="PHONE"    value="+91 7010405953" />
            <SBItem label="LOCATION" value="Puducherry, India" />
            <SBItem label="GITHUB"   value="github.com/angularsathish" />
            <SBItem label="LINKEDIN" value="linkedin.com/in/sathish-kumar-184aa962" />
          </SBSection>

          <SBSection title="TECHNICAL SKILLS">
            {TECH_BARS.map(s => <SkillBar key={s.name} name={s.name} level={s.level} />)}
          </SBSection>
        </div>

        {/* Content P1 */}
        <div style={mainSty}>
          {/* Header */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '.72rem', fontWeight: 700, color: '#10b981', letterSpacing: '.12em' }}>S/K</span>
            <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: '#0f172a', margin: '4px 0 3px' }}>SATHISH KUMAR</h1>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#10b981' }}>Senior Full-Stack Developer · {exp}+ Years</p>
            <div style={{ width: 60, height: 3, background: '#10b981', borderRadius: 2, marginTop: 10 }} />
          </div>

          <CSection title="Professional Summary">
            <p style={{ fontSize: '1rem', color: '#374151', lineHeight: 1.8 }}>
              Full-Stack Developer with {exp}+ years building ShelfPerks — a production retail OS used by merchants across India.
              Expert in Angular, React, Next.js, Node.js, NestJS, and GraphQL. Strong track record of owning features end-to-end,
              delivering on time, and communicating proactively. Currently working with 2497 Inc. as a dedicated hourly resource.
            </p>
          </CSection>

          <CSection title="Work Experience">
            {JOBS.map((job, i) => (
              <div key={i} style={{ marginBottom: i < JOBS.length - 1 ? '1.6rem' : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 5, marginBottom: 6 }}>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: 2 }}>{job.role}</h3>
                    <p style={{ fontSize: '.92rem', fontWeight: 600, color: '#059669', marginBottom: 2 }}>{job.company}</p>
                    <p style={{ fontSize: '.82rem', color: '#6b7280' }}>{job.sub}</p>
                  </div>
                  <span style={{ fontSize: '.8rem', fontFamily: 'monospace', fontWeight: 600, color: job.current ? '#059669' : '#64748b', background: job.current ? '#f0fdf4' : '#f8fafc', border: `1px solid ${job.current ? '#bbf7d0' : '#e2e8f0'}`, padding: '3px 10px', borderRadius: 7, alignSelf: 'flex-start', whiteSpace: 'nowrap' }}>{job.period}</span>
                </div>
                <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
                  {job.points.map((pt, pi) => (
                    <li key={pi} style={{ display: 'flex', gap: 9, fontSize: '.92rem', color: '#374151', marginBottom: 5, lineHeight: 1.6 }}>
                      <span style={{ color: '#059669', flexShrink: 0 }}>▸</span>{pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CSection>
        </div>
      </div>

      {/* Page 2 label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 .5rem' }}>
        <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
        <span style={{ fontSize: '.75rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '.1em' }}>PAGE 2</span>
        <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
      </div>

      {/* ═══ PAGE 2 ═══ */}
      <div style={pageWrapSty}>

        {/* Sidebar P2 */}
        <div style={sbSty}>
          <SBSection title="SOFT SKILLS">
            {SOFT_SKILLS.map(([name, score]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.88rem', color: c.text, marginBottom: 10 }}>
                <span>{name}</span><span style={{ color: c.title, fontWeight: 600 }}>{score}</span>
              </div>
            ))}
          </SBSection>

          <SBSection title="LANGUAGES">
            <SkillBar name="Tamil"   level={95} note="Native" />
            <SkillBar name="English" level={65} note="Intermediate" />
          </SBSection>

          <SBSection title="PERSONAL">
            <SBItem label="NATIONALITY"    value="Indian" />
            <SBItem label="DATE OF BIRTH"  value="26 April 1992" />
            <SBItem label="MARITAL STATUS" value="Married" />
          </SBSection>
        </div>

        {/* Content P2 */}
        <div style={mainSty}>

          <CSection title="Education">
            {[
              { degree: 'Bachelor of Computer Science', school: 'Dr. C.V. Raman University',            year: '2010–2013', pct: '63.9%' },
              { degree: 'Higher Secondary (12th)',       school: "St. Joseph's Higher Secondary School", year: '2008–2010', pct: '68.4%' },
            ].map((e, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: i === 0 ? '1.1rem' : 0 }}>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>{e.degree}</h4>
                  <p style={{ fontSize: '.88rem', color: '#059669', fontWeight: 600, marginTop: 2 }}>{e.school}</p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: '.85rem', color: '#64748b' }}>{e.year}</p>
                  <p style={{ fontSize: '.82rem', color: '#10b981', fontWeight: 600 }}>{e.pct}</p>
                </div>
              </div>
            ))}
          </CSection>

          <CSection title="Key Projects">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {PROJECTS.map((p, i) => (
                <div key={i} style={{ padding: '.9rem 1rem', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ fontSize: '.95rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>{p.title}</h4>
                  <p style={{ fontSize: '.78rem', color: '#059669', fontWeight: 600, marginBottom: 7 }}>{p.tech}</p>
                  <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
                    {p.points.map((pt, pi) => <li key={pi} style={{ fontSize: '.82rem', color: '#6b7280', marginBottom: 4, lineHeight: 1.45 }}>• {pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </CSection>

          <CSection title="Areas of Interest">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 1rem' }}>
              {[
                'Modern Frontend — Angular, React, Next.js',
                'Backend Architecture & API Design',
                'Cloud & Serverless — Firebase, AWS, Vercel',
                'Database Design — MySQL, MongoDB',
                'E-Commerce & Payment Integration',
                'Real-time Apps & Performance Optimisation',
              ].map((item, i) => (
                <p key={i} style={{ fontSize: '.88rem', color: '#475569', lineHeight: 1.5 }}>• {item}</p>
              ))}
            </div>
          </CSection>

          <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
            <p style={{ fontSize: '.82rem', color: '#9ca3af' }}>
              I hereby declare that the above information is true and accurate to the best of my knowledge.
            </p>
            <p style={{ fontSize: '.82rem', color: '#9ca3af', marginTop: 5 }}>
              Date: {new Date().toLocaleDateString('en-GB')} · Place: Puducherry
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Helper (1-page) ───────────────────────────────────────────────── */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 11 }}>
      <div style={{ fontSize: 8.5, fontWeight: 700, color: '#0f172a', letterSpacing: '.08em',
        borderBottom: '1.5px solid #059669', paddingBottom: 4, marginBottom: 9 }}>
        {title.toUpperCase()}
      </div>
      {children}
    </section>
  );
}

/* ─── Export ────────────────────────────────────────────────────────── */
const ResumeMobileView: React.FC<{ template: TemplateType; sidebarTheme?: SidebarTheme }> = ({ template, sidebarTheme = 'green' }) =>
  template === '1-page' ? <OnePageResume /> : <TwoPageResume sidebarTheme={sidebarTheme} />;

export default ResumeMobileView;
