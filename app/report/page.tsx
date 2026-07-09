// Project Report Page — Server Component
// Completely redesigned with animated vertical timeline, shimmer text,
// gradient borders, staggered section entrances, and premium transitions.

import {
  FileText, Code2, Database, BarChart2, Lightbulb, Target,
  CheckCircle2, Layers, GitBranch, FlaskConical, Monitor,
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════════ */

const tools = [
  { name: 'Python 3.11',         color: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/25' },
  { name: 'Pandas',              color: 'bg-blue-500/15 text-blue-300 border-blue-500/25' },
  { name: 'Matplotlib / Seaborn',color: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25' },
  { name: 'PostgreSQL',          color: 'bg-sky-500/15 text-sky-300 border-sky-500/25' },
  { name: 'SQLAlchemy',          color: 'bg-orange-500/15 text-orange-300 border-orange-500/25' },
  { name: 'Jupyter Notebook',    color: 'bg-amber-500/15 text-amber-300 border-amber-500/25' },
  { name: 'Next.js 16',          color: 'bg-white/10 text-slate-200 border-white/20' },
  { name: 'TypeScript',          color: 'bg-blue-600/15 text-blue-300 border-blue-600/25' },
  { name: 'Tailwind CSS v4',     color: 'bg-teal-500/15 text-teal-300 border-teal-500/25' },
  { name: 'Recharts',            color: 'bg-green-500/15 text-green-300 border-green-500/25' },
  { name: 'Power BI',            color: 'bg-yellow-600/15 text-yellow-300 border-yellow-600/25' },
  { name: 'Vercel',              color: 'bg-purple-500/15 text-purple-300 border-purple-500/25' },
];

const findings = [
  {
    icon: '📦',
    accent: 'from-violet-500 to-purple-400',
    border: 'border-violet-500/20 hover:border-violet-500/50',
    glow: 'hover:shadow-violet-500/10',
    title: 'Clothing Dominates Revenue',
    detail: 'The Clothing category consistently generates the highest revenue across all seasons and both genders — the most critical segment for inventory and promotional investment.',
  },
  {
    icon: '👥',
    accent: 'from-cyan-500 to-sky-400',
    border: 'border-cyan-500/20 hover:border-cyan-500/50',
    glow: 'hover:shadow-cyan-500/10',
    title: 'Balanced Gender Contribution',
    detail: 'Both genders contribute significantly to revenue, highlighting the need for inclusive, gender-neutral marketing alongside targeted demographic campaigns.',
  },
  {
    icon: '🌟',
    accent: 'from-amber-500 to-orange-400',
    border: 'border-amber-500/20 hover:border-amber-500/50',
    glow: 'hover:shadow-amber-500/10',
    title: 'Subscription Value Confirmed',
    detail: 'Subscribed customers show higher average order values — validating subscriptions as a core revenue lever. Expanding perks and awareness is strongly recommended.',
  },
  {
    icon: '📅',
    accent: 'from-emerald-500 to-green-400',
    border: 'border-emerald-500/20 hover:border-emerald-500/50',
    glow: 'hover:shadow-emerald-500/10',
    title: 'Seasonal Peaks Drive Strategy',
    detail: 'One season significantly outperforms others. Inventory build-up and promotional pushes should be planned 6–8 weeks before the peak to maximize conversion.',
  },
  {
    icon: '🔄',
    accent: 'from-pink-500 to-fuchsia-400',
    border: 'border-pink-500/20 hover:border-pink-500/50',
    glow: 'hover:shadow-pink-500/10',
    title: 'High Repeat Buyer Rate',
    detail: 'A significant share qualifies as repeat buyers (>5 purchases) — the backbone of stable revenue. Prioritize VIP programs and early access for this segment.',
  },
  {
    icon: '💳',
    accent: 'from-rose-500 to-red-400',
    border: 'border-rose-500/20 hover:border-rose-500/50',
    glow: 'hover:shadow-rose-500/10',
    title: 'Diverse Payment Preferences',
    detail: 'No single method dominates — customers use Credit Cards, PayPal, Venmo, Cash, and more. Maintaining full checkout diversity is essential to prevent drop-off.',
  },
];

const steps = [
  {
    num: '01',
    icon: <Layers size={15} />,
    color: 'text-violet-300 bg-violet-600/25 border-violet-500/30',
    dotColor: 'bg-violet-500 shadow-violet-500/60',
    title: 'Data Acquisition & Inspection',
    detail: 'Received the raw CSV dataset with 3,900 records and 18 columns. Conducted initial inspection using Python (Pandas) to understand schema, data types, null values, and value distributions.',
    tags: ['Python', 'Pandas', 'CSV'],
  },
  {
    num: '02',
    icon: <CheckCircle2 size={15} />,
    color: 'text-cyan-300 bg-cyan-600/25 border-cyan-500/30',
    dotColor: 'bg-cyan-500 shadow-cyan-500/60',
    title: 'Data Cleaning & Preprocessing',
    detail: 'Handled missing values, standardized categorical fields, and engineered derived columns — Age Group bins (18–24, 25–34, 35–49, 50–64, 65+) — for segmentation analysis.',
    tags: ['Pandas', 'Feature Engineering'],
  },
  {
    num: '03',
    icon: <Database size={15} />,
    color: 'text-sky-300 bg-sky-600/25 border-sky-500/30',
    dotColor: 'bg-sky-500 shadow-sky-500/60',
    title: 'SQL Migration & Querying (PostgreSQL)',
    detail: 'Migrated the cleaned dataset into PostgreSQL via SQLAlchemy. Executed 10 structured queries covering revenue breakdowns, segmentation, top products, shipping, and subscription analysis.',
    tags: ['PostgreSQL', 'SQLAlchemy', '10 Queries'],
  },
  {
    num: '04',
    icon: <FlaskConical size={15} />,
    color: 'text-emerald-300 bg-emerald-600/25 border-emerald-500/30',
    dotColor: 'bg-emerald-500 shadow-emerald-500/60',
    title: 'Exploratory Data Analysis',
    detail: 'Performed EDA using Matplotlib and Seaborn — visualizing distributions, Pearson correlations, and seasonal trends. Generated heatmaps, box plots, and bar charts to surface hidden patterns.',
    tags: ['Matplotlib', 'Seaborn', 'Jupyter'],
  },
  {
    num: '05',
    icon: <Monitor size={15} />,
    color: 'text-amber-300 bg-amber-600/25 border-amber-500/30',
    dotColor: 'bg-amber-500 shadow-amber-500/60',
    title: 'Interactive Dashboard (Next.js)',
    detail: 'Built this dashboard with server-side CSV parsing in Next.js App Router, passing aggregated data to Recharts client components. All figures are live-computed — zero hardcoded values.',
    tags: ['Next.js 16', 'Recharts', 'TypeScript'],
  },
];

const dataFields = [
  { label: 'Customer ID',          desc: 'Unique identifier per customer',                      color: 'border-l-violet-500' },
  { label: 'Age',                  desc: 'Customer age (18–70 years)',                          color: 'border-l-cyan-500' },
  { label: 'Gender',               desc: 'Male / Female',                                       color: 'border-l-pink-500' },
  { label: 'Item Purchased',       desc: 'Specific product name',                               color: 'border-l-emerald-500' },
  { label: 'Category',             desc: 'Clothing, Footwear, Accessories, Outerwear',          color: 'border-l-amber-500' },
  { label: 'Purchase Amount (USD)',desc: 'Transaction value ($20–$100)',                        color: 'border-l-green-500' },
  { label: 'Location',             desc: 'US State of the customer',                            color: 'border-l-sky-500' },
  { label: 'Season',               desc: 'Spring, Summer, Fall, Winter',                        color: 'border-l-orange-500' },
  { label: 'Review Rating',        desc: 'Product rating (1.0–5.0)',                            color: 'border-l-yellow-500' },
  { label: 'Subscription Status',  desc: 'Yes / No',                                            color: 'border-l-violet-400' },
  { label: 'Shipping Type',        desc: 'Standard, Express, Free, 2-Day, Next Day, Pickup',   color: 'border-l-blue-500' },
  { label: 'Discount Applied',     desc: 'Yes / No',                                            color: 'border-l-rose-500' },
  { label: 'Payment Method',       desc: 'Credit Card, PayPal, Venmo, Cash, etc.',              color: 'border-l-teal-500' },
  { label: 'Purchase Frequency',   desc: 'Weekly, Monthly, Quarterly, etc.',                    color: 'border-l-fuchsia-500' },
  { label: 'Previous Purchases',   desc: 'Count of past purchases (loyalty signal)',            color: 'border-l-indigo-500' },
];

/* ═══════════════════════════════════════════════════════════════
   SECTION WRAPPER
═══════════════════════════════════════════════════════════════ */

interface SectionProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  accentFrom?: string;
  accentTo?: string;
  delay?: string;
}

function Section({ icon, title, subtitle, children, accentFrom = '#7c3aed', accentTo = '#06b6d4', delay = '0ms' }: SectionProps) {
  return (
    <section
      className="report-section animate-fade-in-up rounded-2xl border border-white/6 bg-[#0f0f1e] p-6 shadow-xl"
      style={{ animationDelay: delay }}
    >
      {/* Header */}
      <div className="mb-5 flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/8 shadow-lg"
          style={{ background: `linear-gradient(135deg, ${accentFrom}25, ${accentTo}15)`, color: accentFrom }}
        >
          {icon}
        </div>
        <div>
          <h2 className="text-base font-bold text-white">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>

      {/* Gradient divider */}
      <div
        className="mb-5 h-px w-full rounded-full opacity-30"
        style={{ background: `linear-gradient(to right, ${accentFrom}, ${accentTo}, transparent)` }}
      />

      {children}
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════ */

export default function ReportPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-5">

      {/* ── HERO BANNER ── */}
      <div className="animate-fade-in-up gradient-border relative overflow-hidden p-7">
        {/* Floating orbs */}
        <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-violet-600/15 blur-3xl animate-float" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyan-600/10 blur-3xl animate-float delay-300" />

        {/* Badge */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-600/10 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse-glow" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">Analytics Project #1</span>
        </div>

        <h1 className="text-3xl font-black leading-tight text-white sm:text-4xl">
          Customer Shopping{' '}
          <span className="shimmer-text">Behavior</span>{' '}
          <br className="hidden sm:block" />& Churn Analysis
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
          A complete end-to-end data analytics project spanning data ingestion, PostgreSQL querying,
          Python EDA, and an interactive Next.js analytics dashboard.
        </p>

        {/* Project stats row */}
        <div className="mt-5 flex flex-wrap gap-3">
          {[
            { val: '3,900', lbl: 'Customers' },
            { val: '18',    lbl: 'Features'  },
            { val: '10',    lbl: 'SQL Queries'},
            { val: '5',     lbl: 'Chart Types'},
          ].map(({ val, lbl }) => (
            <div key={lbl} className="rounded-xl border border-white/8 bg-white/4 px-4 py-2 text-center">
              <p className="text-lg font-bold text-white">{val}</p>
              <p className="text-[10px] text-slate-500">{lbl}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROJECT OVERVIEW ── */}
      <Section
        icon={<Target size={18} />}
        title="Project Overview"
        subtitle="Business goals, objectives, and key outcomes"
        accentFrom="#7c3aed"
        accentTo="#06b6d4"
        delay="80ms"
      >
        <div className="space-y-3 text-sm leading-relaxed text-slate-400">
          <p>
            This project investigates the purchasing patterns, demographic profiles, and behavioral
            tendencies of{' '}
            <span className="font-semibold text-violet-300">3,900 retail customers</span> using a
            structured CSV dataset. The primary business goal is to surface actionable insights
            that enable data-driven decision-making across marketing, inventory, and retention.
          </p>
          <p>
            The analysis centers on three objectives: <span className="text-slate-200">(1)</span> identifying
            revenue drivers across categories, seasons, and demographics;{' '}
            <span className="text-slate-200">(2)</span> segmenting customers into New, Returning, and Loyal groups
            based on purchase history; <span className="text-slate-200">(3)</span> evaluating how subscriptions,
            discounts, and payment behavior impact overall revenue.
          </p>
          <p>
            The deliverable is this self-service interactive dashboard — built with Next.js and
            Recharts — giving stakeholders live, data-backed answers without spreadsheets or BI tools.
          </p>
        </div>
      </Section>

      {/* ── DATA DESCRIPTION ── */}
      <Section
        icon={<Database size={18} />}
        title="Data Description"
        subtitle="Dataset source, structure, and 15 key features"
        accentFrom="#0ea5e9"
        accentTo="#6366f1"
        delay="160ms"
      >
        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          The dataset contains{' '}
          <span className="font-semibold text-slate-200">3,900 customer transaction records</span>{' '}
          from a simulated retail environment — 18 columns covering demographics, product details,
          and transactional metadata.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {dataFields.map(({ label, desc, color }, i) => (
            <div
              key={label}
              className={`animate-fade-in-up rounded-xl border-l-2 border border-white/5 bg-white/3 px-3 py-2.5 transition-colors duration-200 hover:bg-white/5 hover:border-white/10 ${color}`}
              style={{ animationDelay: `${200 + i * 35}ms` }}
            >
              <p className="text-xs font-semibold text-slate-200">{label}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── METHODOLOGY — VERTICAL TIMELINE ── */}
      <Section
        icon={<GitBranch size={18} />}
        title="Methodology"
        subtitle="5-step data analytics lifecycle from raw CSV to live dashboard"
        accentFrom="#10b981"
        accentTo="#06b6d4"
        delay="240ms"
      >
        <div className="relative">
          {/* Continuous vertical gradient line */}
          <div className="timeline-line" />

          <ol className="space-y-0">
            {steps.map(({ num, icon, color, dotColor, title, detail, tags }, i) => (
              <li
                key={num}
                className="animate-fade-in-left relative flex gap-5 pb-8 last:pb-0"
                style={{ animationDelay: `${300 + i * 100}ms` }}
              >
                {/* Timeline dot */}
                <div className="relative z-10 flex shrink-0 flex-col items-center">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-bold shadow-lg ${color}`}>
                    {icon}
                  </div>
                </div>

                {/* Content box */}
                <div className="group flex-1 rounded-xl border border-white/5 bg-white/3 p-4 transition-all duration-300 hover:border-white/12 hover:bg-white/5 hover:-translate-y-0.5 hover:shadow-lg">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-black text-slate-600">STEP {num}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-100">{title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{detail}</p>
                  {/* Tech tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-2 py-0.5 text-[9px] font-semibold text-slate-400 uppercase tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ── TOOLS ── */}
      <Section
        icon={<Code2 size={18} />}
        title="Software & Tools Used"
        subtitle="Full technology stack across data, analysis, and dashboarding layers"
        accentFrom="#f59e0b"
        accentTo="#ec4899"
        delay="320ms"
      >
        <div className="flex flex-wrap gap-2">
          {tools.map(({ name, color }, i) => (
            <span
              key={name}
              className={`tool-badge animate-scale-in rounded-full border px-3 py-1.5 text-xs font-semibold ${color}`}
              style={{ animationDelay: `${400 + i * 40}ms` }}
            >
              {name}
            </span>
          ))}
        </div>
      </Section>

      {/* ── KEY FINDINGS ── */}
      <Section
        icon={<Lightbulb size={18} />}
        title="Key Findings & Recommendations"
        subtitle="Primary insights derived from the 3,900-record dataset"
        accentFrom="#a855f7"
        accentTo="#06b6d4"
        delay="400ms"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {findings.map(({ icon, accent, border, glow, title, detail }, i) => (
            <div
              key={title}
              className={`finding-card animate-fade-in-up relative overflow-hidden rounded-xl border bg-white/3 p-4 shadow-lg ${border} ${glow}`}
              style={{ animationDelay: `${480 + i * 80}ms` }}
            >
              {/* Colored top gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${accent} opacity-80`} />

              {/* Corner glow */}
              <div className={`pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full blur-2xl bg-gradient-to-br ${accent} opacity-10`} />

              <p className="mb-2.5 text-2xl">{icon}</p>
              <p className="text-sm font-bold text-slate-100">{title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{detail}</p>
            </div>
          ))}
        </div>
      </Section>

    </div>
  );
}
