// src/components/ResumePDF2Page.tsx  — 2-page professional with dynamic sidebar theme
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { getExpYears } from '../utils/experience';

export type SidebarTheme = 'green' | 'navy' | 'slate';

const THEMES = {
  green: { bg: '#065f46', track: '#047857', fill: '#34d399', title: '#6ee7b7', text: '#d1fae5', label: '#6ee7b7', value: '#a7f3d0' },
  navy:  { bg: '#0f2d52', track: '#1e3a5f', fill: '#60a5fa', title: '#93c5fd', text: '#bfdbfe', label: '#93c5fd', value: '#bfdbfe' },
  slate: { bg: '#1e293b', track: '#334155', fill: '#10b981', title: '#34d399', text: '#e2e8f0', label: '#10b981', value: '#cbd5e1' },
};

function makeStyles(t: typeof THEMES.green) {
  return StyleSheet.create({
    page:    { flexDirection: 'row', backgroundColor: '#ffffff', fontFamily: 'Helvetica' },
    sidebar: { width: '35%', backgroundColor: t.bg, padding: 20, paddingTop: 30, color: '#ffffff' },
    content: { width: '65%', padding: 24, paddingTop: 30, backgroundColor: '#ffffff' },

    /* ── Sidebar ── */
    sidebarSection: { marginTop: 20 },
    sidebarTitle: {
      fontSize: 11, fontWeight: 'bold', marginBottom: 10,
      color: t.title, paddingBottom: 5, borderBottom: `2 solid ${t.fill}`,
    },
    contactLabel: { fontSize: 9.5, fontWeight: 'bold', marginBottom: 2, marginTop: 8, color: t.label },
    contactText:  { fontSize: 9.5, lineHeight: 1.5, color: t.value },
    socialItem:   { fontSize: 9, marginBottom: 7, lineHeight: 1.4, color: t.value },
    skillItem:    { marginBottom: 9 },
    skillHeader:  { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    skillName:    { fontSize: 9, fontWeight: 'bold', color: t.text },
    skillPct:     { fontSize: 8.5, color: t.title },
    skillBar:     { height: 5, backgroundColor: t.track, borderRadius: 3 },
    skillFill:    { height: 5, backgroundColor: t.fill,  borderRadius: 3 },
    softSkillRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7, fontSize: 9, color: t.text },
    langItem:     { marginBottom: 10 },

    /* ── Content header ── */
    initials:  { fontSize: 13, fontWeight: 'bold', marginBottom: 8, letterSpacing: 3, color: t.fill },
    name:      { fontSize: 28, fontWeight: 'bold', color: '#0f172a', marginBottom: 4 },
    jobTitle:  { fontSize: 13, color: '#10b981', marginBottom: 3, fontWeight: 'bold' },
    divider:   { height: 3, backgroundColor: '#10b981', marginTop: 8, marginBottom: 14, width: 70 },

    /* ── Content sections ── */
    section:     { marginBottom: 14 },
    secTitle:    { fontSize: 13, fontWeight: 'bold', color: '#0f172a', marginBottom: 9, paddingBottom: 4, borderBottom: '2 solid #10b981' },
    profileText: { fontSize: 11, color: '#475569', lineHeight: 1.65, textAlign: 'justify' },
    itemTitle:   { fontSize: 12, fontWeight: 'bold', color: '#0f172a', marginBottom: 3 },
    itemSub:     { fontSize: 10.5, color: '#10b981', marginBottom: 2, fontWeight: 'bold' },
    itemDate:    { fontSize: 9, color: '#64748b', marginBottom: 6 },
    itemPct:     { fontSize: 9, color: '#10b981', position: 'absolute', right: 0, fontWeight: 'bold' },
    bullet:      { fontSize: 9.5, color: '#475569', marginBottom: 4, lineHeight: 1.4 },
    areaItem:    { fontSize: 10, color: '#475569', marginBottom: 5, marginLeft: 10 },
    infoRow:     { flexDirection: 'row', marginBottom: 7, fontSize: 10 },
    infoLabel:   { width: '45%', color: '#475569', fontWeight: 'bold' },
    infoValue:   { width: '55%', color: '#0f172a' },
    declaration: { fontSize: 10, color: '#475569', lineHeight: 1.6, marginTop: 8 },
    sigSection:  { marginTop: 16 },
    sigText:     { fontSize: 9.5, color: '#64748b', marginBottom: 4 },
    sigLine:     { borderTop: '1 solid #cbd5e1', width: 140, marginTop: 20 },
    badge:       { position: 'absolute', bottom: 18, right: 22, fontSize: 11, color: t.fill, letterSpacing: 2, fontWeight: 'bold' },

    /* ── Project cards (page 2) ── */
    projectGrid:  { flexDirection: 'row', flexWrap: 'wrap' },
    projectCard:  { width: '48%', backgroundColor: '#f8fafc', borderRadius: 4, padding: '8 10', marginRight: '4%', marginBottom: 10, border: '1 solid #e2e8f0' },
    projectCardR: { width: '48%', backgroundColor: '#f8fafc', borderRadius: 4, padding: '8 10', marginBottom: 10, border: '1 solid #e2e8f0' },
    projectTitle: { fontSize: 11, fontWeight: 'bold', color: '#0f172a', marginBottom: 3 },
    projectTech:  { fontSize: 8.5, color: '#10b981', fontWeight: 'bold', marginBottom: 5 },
    projectBullet:{ fontSize: 9.5, color: '#475569', marginBottom: 3 },
  });
}

const SKILLS = [
  ['ANGULAR', 90], ['REACT / NEXT.JS', 88], ['NODE.JS', 90],
  ['NESTJS', 82],  ['TYPESCRIPT', 90],      ['GRAPHQL', 80],
  ['FIREBASE', 88],['MYSQL', 78],           ['MONGODB', 82],
] as const;

const SOFT_SKILLS = [
  ['Team Collaboration', '90/100'], ['Problem Solving', '92/100'],
  ['Leadership', '85/100'],         ['Communication', '88/100'],
  ['Creative Thinking', '90/100'],  ['Time Management', '87/100'],
] as const;

const PROJECTS_P2 = [
  {
    title: 'ShelfPerks POS',
    tech: 'Angular · Node.js · GraphQL · Firebase',
    bullets: ['Offline-first PWA with real-time inventory deduction', 'Multi-terminal, conflict-free transactions', 'Barcode scanning & receipt printing'],
  },
  {
    title: 'ShelfPerks Storefront',
    tech: 'Next.js · React · Node.js · MongoDB',
    bullets: ['SSR for instant loads & SEO product pages', 'Gift cards, coupons & loyalty rewards', 'Real-time stock availability & search'],
  },
  {
    title: 'Merchant Admin Panel',
    tech: 'Angular · NestJS · GraphQL · MySQL',
    bullets: ['PO & quotation workflows with approval chain', 'Bulk catalogue import/export (Excel, CSV)', 'Role-based access with store-level permissions'],
  },
  {
    title: 'Analytics Dashboard',
    tech: 'React · Node.js · Firebase · TypeScript',
    bullets: ['Drill-down charts by store, category & date', 'Automated daily/weekly email reports with KPIs', 'Real-time sales tracking & low-stock alerts'],
  },
];

const ResumePDF2Page = ({ sidebarTheme = 'green' }: { sidebarTheme?: SidebarTheme }) => {
  const t  = THEMES[sidebarTheme];
  const st = makeStyles(t);
  const exp = getExpYears();

  return (
    <Document>

      {/* ═══════════════ PAGE 1 ═══════════════ */}
      <Page size="A4" style={st.page}>

        {/* ── Sidebar P1 ── */}
        <View style={st.sidebar}>
          <View style={[st.sidebarSection, { marginTop: 0 }]}>
            <Text style={st.sidebarTitle}>CONTACT</Text>
            <Text style={st.contactLabel}>ADDRESS</Text>
            <Text style={st.contactText}>Bahour, Puducherry, India</Text>
            <Text style={st.contactLabel}>PHONE</Text>
            <Text style={st.contactText}>+91 7010405953</Text>
            <Text style={st.contactLabel}>EMAIL</Text>
            <Text style={st.contactText}>sathish.stack@gmail.com</Text>
          </View>

          <View style={st.sidebarSection}>
            <Text style={st.sidebarTitle}>ONLINE</Text>
            <Text style={st.contactLabel}>LINKEDIN</Text>
            <Text style={st.socialItem}>linkedin.com/in/{'\n'}sathish-kumar-184aa962</Text>
            <Text style={st.contactLabel}>GITHUB</Text>
            <Text style={st.socialItem}>github.com/angularsathish</Text>
            <Text style={st.contactLabel}>PORTFOLIO</Text>
            <Text style={st.socialItem}>sathish-nx-three.vercel.app</Text>
          </View>

          <View style={st.sidebarSection}>
            <Text style={st.sidebarTitle}>TECHNICAL SKILLS</Text>
            {SKILLS.map(([name, level]) => (
              <View key={name} style={st.skillItem}>
                <View style={st.skillHeader}>
                  <Text style={st.skillName}>{name}</Text>
                  <Text style={st.skillPct}>{level}%</Text>
                </View>
                <View style={st.skillBar}>
                  <View style={[st.skillFill, { width: `${level}%` }]} />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── Content P1 ── */}
        <View style={st.content}>
          <Text style={st.initials}>S/K</Text>
          <Text style={st.name}>SATHISH KUMAR</Text>
          <Text style={st.jobTitle}>Senior Full-Stack Developer  ·  {exp}+ Years</Text>
          <View style={st.divider} />

          <View style={st.section}>
            <Text style={st.secTitle}>PROFESSIONAL SUMMARY</Text>
            <Text style={st.profileText}>
              Full-Stack Developer with {exp}+ years building ShelfPerks — a production retail operating
              system used by merchants across India. Expert in Angular, React, Next.js, Node.js, NestJS,
              and GraphQL. Strong track record of owning features end-to-end, delivering on time, and
              communicating proactively. Currently engaged with 2497 Inc. as a dedicated hourly resource
              on the ShelfPerks platform.
            </Text>
          </View>

          <View style={st.section}>
            <Text style={st.secTitle}>EDUCATION</Text>
            <View style={{ marginBottom: 10, position: 'relative' }}>
              <Text style={st.itemTitle}>Dr. C.V. Raman University</Text>
              <Text style={st.itemSub}>Bachelor of Computer Science</Text>
              <Text style={st.itemDate}>2010 – 2013</Text>
              <Text style={st.itemPct}>63.9%</Text>
            </View>
            <View style={{ position: 'relative' }}>
              <Text style={st.itemTitle}>St. Joseph's Higher Secondary School</Text>
              <Text style={st.itemSub}>Higher Secondary (12th)</Text>
              <Text style={st.itemDate}>2008 – 2010</Text>
              <Text style={st.itemPct}>68.4%</Text>
            </View>
          </View>

          <View style={[st.section, { marginBottom: 0 }]}>
            <Text style={st.secTitle}>WORK EXPERIENCE</Text>

            <View style={{ marginBottom: 14 }}>
              <Text style={st.itemTitle}>Full Stack Developer — ShelfPerks / 2497 Inc.</Text>
              <Text style={st.itemSub}>ShelfPerks India Private Limited · Chennai</Text>
              <Text style={st.itemDate}>May 2026 – Present · Direct, Hourly engagement</Text>
              <Text style={st.bullet}>• Build & maintain core POS, inventory and e-commerce modules</Text>
              <Text style={st.bullet}>• Build merchant admin UIs and storefronts (Angular, React)</Text>
              <Text style={st.bullet}>• Design GraphQL & REST APIs with Firebase, MySQL & MongoDB</Text>
              <Text style={st.bullet}>• Implement payment flows, POs, quotations and return workflows</Text>
            </View>

            <View>
              <Text style={st.itemTitle}>Full Stack Developer — Actech Software Pvt Ltd</Text>
              <Text style={st.itemSub}>Puducherry, India · Full-time</Text>
              <Text style={st.itemDate}>Apr 2018 – Apr 2026 · 8 years</Text>
              <Text style={st.bullet}>• Architected the full ShelfPerks retail platform from scratch</Text>
              <Text style={st.bullet}>• Built REST & GraphQL APIs on Firebase, MySQL and MongoDB</Text>
              <Text style={st.bullet}>• Integrated payment gateways, gift cards & loyalty programs</Text>
              <Text style={st.bullet}>• Built analytics dashboards for sales, inventory and insights</Text>
            </View>
          </View>
        </View>
      </Page>

      {/* ═══════════════ PAGE 2 ═══════════════ */}
      <Page size="A4" style={st.page}>

        {/* ── Sidebar P2 ── */}
        <View style={st.sidebar}>
          <View style={[st.sidebarSection, { marginTop: 0 }]}>
            <Text style={st.sidebarTitle}>SOFT SKILLS</Text>
            <View style={{ marginTop: 8 }}>
              {SOFT_SKILLS.map(([name, score]) => (
                <View key={name} style={st.softSkillRow}>
                  <Text>{name}</Text>
                  <Text style={{ color: t.title }}>{score}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={st.sidebarSection}>
            <Text style={st.sidebarTitle}>LANGUAGES</Text>
            {[['TAMIL', 95, 'Native'], ['ENGLISH', 65, 'Intermediate']].map(([lang, lvl, note]) => (
              <View key={lang as string} style={st.langItem}>
                <View style={st.skillHeader}>
                  <Text style={st.skillName}>{lang as string}</Text>
                  <Text style={st.skillPct}>{note as string}</Text>
                </View>
                <View style={st.skillBar}>
                  <View style={[st.skillFill, { width: `${lvl}%` }]} />
                </View>
              </View>
            ))}
          </View>

          <View style={st.sidebarSection}>
            <Text style={st.sidebarTitle}>PERSONAL</Text>
            <Text style={st.contactLabel}>NATIONALITY</Text>
            <Text style={st.contactText}>Indian</Text>
            <Text style={st.contactLabel}>DATE OF BIRTH</Text>
            <Text style={st.contactText}>26 April 1992</Text>
            <Text style={st.contactLabel}>MARITAL STATUS</Text>
            <Text style={st.contactText}>Married</Text>
          </View>
        </View>

        {/* ── Content P2 ── */}
        <View style={st.content}>

          <View style={st.section}>
            <Text style={st.secTitle}>KEY PROJECTS</Text>
            <View style={st.projectGrid}>
              {PROJECTS_P2.map((p, i) => (
                <View key={i} style={i % 2 === 0 ? st.projectCard : st.projectCardR}>
                  <Text style={st.projectTitle}>{p.title}</Text>
                  <Text style={st.projectTech}>{p.tech}</Text>
                  {p.bullets.map((b, bi) => (
                    <Text key={bi} style={st.projectBullet}>• {b}</Text>
                  ))}
                </View>
              ))}
            </View>
          </View>

          <View style={st.section}>
            <Text style={st.secTitle}>AREAS OF INTEREST</Text>
            <Text style={st.areaItem}>• Modern Frontend Development — Angular, React, Next.js, Vue.js</Text>
            <Text style={st.areaItem}>• Backend Architecture & API Design — Node.js, NestJS, Express.js</Text>
            <Text style={st.areaItem}>• Cloud Solutions & Serverless — Firebase, AWS, Vercel</Text>
            <Text style={st.areaItem}>• Database Design & Optimisation — MySQL, MongoDB, PostgreSQL</Text>
            <Text style={st.areaItem}>• E-Commerce, Payments & Loyalty Program Integration</Text>
            <Text style={st.areaItem}>• Real-time Applications & WebSocket Communication</Text>
            <Text style={st.areaItem}>• Performance Optimisation & Code Quality</Text>
          </View>

          <View style={st.section}>
            <Text style={st.secTitle}>PERSONAL INFORMATION</Text>
            <View style={{ marginTop: 6 }}>
              {[['Nationality', 'Indian'], ['Date of Birth', '26th April 1992'], ['Marital Status', 'Married']].map(([label, value]) => (
                <View key={label} style={st.infoRow}>
                  <Text style={st.infoLabel}>{label}</Text>
                  <Text style={st.infoValue}>{value}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[st.section, { marginBottom: 0 }]}>
            <Text style={st.secTitle}>DECLARATION</Text>
            <Text style={st.declaration}>
              I hereby declare that all the above information is true and accurate to the best of my knowledge and belief.
            </Text>
            <View style={st.sigSection}>
              <Text style={st.sigText}>Date: {new Date().toLocaleDateString('en-GB')}</Text>
              <Text style={st.sigText}>Place: Puducherry</Text>
              <View style={st.sigLine} />
            </View>
          </View>

          <Text style={st.badge}>S/K</Text>
        </View>
      </Page>
    </Document>
  );
};

export default ResumePDF2Page;
