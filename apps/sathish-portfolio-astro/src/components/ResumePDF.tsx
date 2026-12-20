// src/components/ResumePDF.tsx  — Modern Compact (matches HTML preview design)
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { getExpYears } from '../utils/experience';

const G  = '#059669';
const TX = '#0f172a';
const MU = '#475569';
const SU = '#94a3b8';
const BR = '#e2e8f0';
const GB = '#f0fdf4';

const s = StyleSheet.create({
  page: {
    padding: 28,
    paddingBottom: 24,
    backgroundColor: '#fff',
    fontFamily: 'Helvetica',
    flexDirection: 'column',
  },

  /* ── Header ───────────────────────────── */
  header: {
    borderBottom: `3 solid ${G}`,
    paddingBottom: 12,
    marginBottom: 14,
  },
  name: { fontSize: 25, fontWeight: 'bold', color: TX, marginBottom: 3 },
  titleLine: { fontSize: 12, color: G, fontWeight: 'bold', marginBottom: 8 },
  contactRow: { flexDirection: 'row', flexWrap: 'wrap' },
  contactItem: { fontSize: 8.5, color: MU, marginRight: 14, marginBottom: 1 },

  /* ── Section ──────────────────────────── */
  section: { marginBottom: 11 },
  secTitle: {
    fontSize: 8.5,
    fontWeight: 'bold',
    color: TX,
    borderBottom: `1.5 solid ${G}`,
    paddingBottom: 4,
    marginBottom: 9,
  },

  /* ── Summary ──────────────────────────── */
  summaryText: { fontSize: 10, color: MU, lineHeight: 1.65 },

  /* ── Jobs ─────────────────────────────── */
  jobBlock: { marginBottom: 9 },
  jobHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 2 },
  jobRole: { fontSize: 11, fontWeight: 'bold', color: TX },
  periodBadge: { fontSize: 7.5, color: G, backgroundColor: GB, padding: '2 7', borderRadius: 4 },
  jobCompany: { fontSize: 9.5, fontWeight: 'bold', color: G, marginBottom: 1 },
  jobSub: { fontSize: 8.5, color: SU, marginBottom: 5 },
  bullet: { flexDirection: 'row', marginBottom: 3 },
  bulletArrow: { fontSize: 9.5, color: G, width: 12 },
  bulletText: { fontSize: 9.5, color: MU, lineHeight: 1.45, flex: 1 },

  /* ── Projects grid ────────────────────── */
  projectGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  projectCard: {
    width: '48.5%',
    backgroundColor: '#f8fafc',
    border: `1 solid ${BR}`,
    borderRadius: 4,
    padding: '7 8',
    marginRight: '3%',
    marginBottom: 6,
  },
  projectCardLast: { marginRight: 0 },
  projectTitle: { fontSize: 9.5, fontWeight: 'bold', color: TX, marginBottom: 2 },
  projectTech: { fontSize: 7.5, color: G, fontWeight: 'bold', marginBottom: 4 },
  projectBullet: { fontSize: 8.5, color: MU, marginBottom: 2 },

  /* ── Skills ───────────────────────────── */
  skillsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  skillPill: {
    fontSize: 8.5,
    color: '#065f46',
    backgroundColor: GB,
    padding: '3 8',
    borderRadius: 10,
    marginRight: 5,
    marginBottom: 5,
  },

  /* ── Education ────────────────────────── */
  eduRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  eduTitle: { fontSize: 10, fontWeight: 'bold', color: TX },
  eduSub: { fontSize: 8.5, color: G },
  eduDate: { fontSize: 8.5, color: SU },

  /* ── Footer ───────────────────────────── */
  footer: {
    position: 'absolute',
    bottom: 14,
    left: 28,
    right: 28,
    textAlign: 'center',
    fontSize: 7,
    color: SU,
    borderTop: `0.5 solid ${BR}`,
    paddingTop: 4,
  },
});

const JOBS = [
  {
    role: 'Full Stack Developer',
    company: 'ShelfPerks / 2497 Inc.',
    sub: 'ShelfPerks India Private Limited · Chennai · Direct, Hourly engagement',
    period: 'May 2026 – Present',
    points: [
      'Build and maintain core POS, inventory, and e-commerce modules of the ShelfPerks retail platform',
      'Develop merchant-facing admin interfaces and customer-facing storefronts using Angular and React',
      'Design and consume GraphQL and REST APIs integrated with Firebase, MySQL, and MongoDB',
      'Implement payment processing, purchase orders, quotations, and return/exchange workflows',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Actech Software Pvt Ltd',
    sub: 'Puducherry, India · Full-time · 8 years',
    period: 'Apr 2018 – Apr 2026',
    points: [
      'Architected and built the full ShelfPerks e-commerce platform from the ground up',
      'Built scalable REST APIs and GraphQL services managing Firebase, MySQL, and MongoDB',
      'Implemented payment gateway integrations, gift cards, and points-based loyalty programs',
      'Developed analytics dashboards for inventory, sales, and customer insights',
    ],
  },
];

const PROJECTS = [
  { title: 'ShelfPerks POS',         tech: 'Angular · Node.js · GraphQL · Firebase',    bullets: ['Offline-first PWA with real-time inventory deduction', 'Multi-terminal, conflict-free transactions'] },
  { title: 'ShelfPerks Storefront',   tech: 'Next.js · React · Node.js · MongoDB',        bullets: ['SSR for instant loads & SEO product pages', 'Gift cards, coupons, loyalty system'] },
  { title: 'Merchant Admin Panel',    tech: 'Angular · NestJS · GraphQL · MySQL',          bullets: ['PO & quotation workflows with approval chain', 'Role-based access with store-level permissions'] },
  { title: 'Analytics Dashboard',     tech: 'React · Node.js · Firebase · TypeScript',    bullets: ['Drill-down charts by store, category, or date', 'Automated daily/weekly email reports'] },
];

const SKILLS = ['TypeScript', 'JavaScript', 'Angular', 'React', 'Next.js', 'Node.js', 'NestJS', 'GraphQL', 'REST API', 'Firebase', 'MySQL', 'MongoDB', 'Git'];

const ResumePDF = () => {
  const exp = getExpYears();

  return (
    <Document>
      <Page size="A4" style={s.page}>

        {/* ── Header ── */}
        <View style={s.header}>
          <Text style={s.name}>Sathish Kumar</Text>
          <Text style={s.titleLine}>Senior Full Stack Developer  ·  {exp}+ Years Experience</Text>
          <View style={s.contactRow}>
            {['sathish.stack@gmail.com', '+91 70104 05953', 'Puducherry, India', 'github.com/angularsathish', 'linkedin.com/in/sathish-kumar-184aa962'].map(c => (
              <Text key={c} style={s.contactItem}>{c}</Text>
            ))}
          </View>
        </View>

        {/* ── Summary ── */}
        <View style={s.section}>
          <Text style={s.secTitle}>PROFESSIONAL SUMMARY</Text>
          <Text style={s.summaryText}>
            Senior Full Stack Developer with {exp}+ years dedicated to building ShelfPerks — a production retail operating system used by merchants across India.
            Expert in Angular, React, Next.js, Node.js, NestJS, and GraphQL. Strong track record of owning complex features end-to-end, delivering on time, and
            communicating proactively. Currently working directly with 2497 Inc. as a dedicated hourly resource on the ShelfPerks platform.
          </Text>
        </View>

        {/* ── Experience ── */}
        <View style={s.section}>
          <Text style={s.secTitle}>WORK EXPERIENCE</Text>
          {JOBS.map((job, i) => (
            <View key={i} style={s.jobBlock}>
              <View style={s.jobHeader}>
                <Text style={s.jobRole}>{job.role}</Text>
                <Text style={s.periodBadge}>{job.period}</Text>
              </View>
              <Text style={s.jobCompany}>{job.company}</Text>
              <Text style={s.jobSub}>{job.sub}</Text>
              {job.points.map((pt, pi) => (
                <View key={pi} style={s.bullet}>
                  <Text style={s.bulletArrow}>{'>'}</Text>
                  <Text style={s.bulletText}>{pt}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* ── Projects ── */}
        <View style={s.section}>
          <Text style={s.secTitle}>KEY PROJECTS</Text>
          <View style={s.projectGrid}>
            {PROJECTS.map((p, i) => (
              <View key={i} style={[s.projectCard, i % 2 === 1 ? s.projectCardLast : {}]}>
                <Text style={s.projectTitle}>{p.title}</Text>
                <Text style={s.projectTech}>{p.tech}</Text>
                {p.bullets.map((b, bi) => (
                  <Text key={bi} style={s.projectBullet}>• {b}</Text>
                ))}
              </View>
            ))}
          </View>
        </View>

        {/* ── Skills ── */}
        <View style={s.section}>
          <Text style={s.secTitle}>TECHNICAL SKILLS</Text>
          <View style={s.skillsRow}>
            {SKILLS.map(sk => (
              <Text key={sk} style={s.skillPill}>{sk}</Text>
            ))}
          </View>
        </View>

        {/* ── Education ── */}
        <View style={s.section}>
          <Text style={s.secTitle}>EDUCATION</Text>
          <View style={s.eduRow}>
            <View>
              <Text style={s.eduTitle}>Bachelor of Computer Science</Text>
              <Text style={s.eduSub}>Dr. C.V. Raman University</Text>
            </View>
            <Text style={s.eduDate}>2010 – 2013</Text>
          </View>
        </View>

        {/* ── Footer ── */}
        <Text style={s.footer}>sathish.dev  ·  sathish.stack@gmail.com  ·  Puducherry, India</Text>
      </Page>
    </Document>
  );
};

export default ResumePDF;
