// Project Report Page — Light Theme
import { FileText, Code2, Database, GitBranch, Lightbulb, Target, Layers, CheckCircle2, FlaskConical, Monitor } from 'lucide-react';

const tools = [
  { name: 'Python 3.11',          color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  { name: 'Pandas',               color: 'bg-blue-100   text-blue-800   border-blue-200'   },
  { name: 'Matplotlib / Seaborn', color: 'bg-cyan-100   text-cyan-800   border-cyan-200'   },
  { name: 'PostgreSQL',           color: 'bg-sky-100    text-sky-800    border-sky-200'    },
  { name: 'SQLAlchemy',           color: 'bg-orange-100 text-orange-800 border-orange-200' },
  { name: 'Jupyter Notebook',     color: 'bg-amber-100  text-amber-800  border-amber-200'  },
  { name: 'Next.js 16',           color: 'bg-gray-100   text-gray-800   border-gray-200'   },
  { name: 'TypeScript',           color: 'bg-blue-100   text-blue-800   border-blue-200'   },
  { name: 'Tailwind CSS v4',      color: 'bg-teal-100   text-teal-800   border-teal-200'   },
  { name: 'Recharts',             color: 'bg-green-100  text-green-800  border-green-200'  },
  { name: 'Power BI',             color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  { name: 'Vercel',               color: 'bg-gray-100   text-gray-800   border-gray-200'   },
];

const findings = [
  { icon: '📦', accent: '#1A1A1A', title: 'Clothing Dominates Revenue',     detail: 'The Clothing category consistently generates the highest revenue across all seasons and both genders — the most critical segment for inventory and promotional investment.' },
  { icon: '👥', accent: '#F0C040', title: 'Balanced Gender Contribution',   detail: 'Both genders contribute significantly. Inclusive, gender-neutral marketing alongside targeted demographic campaigns is recommended.' },
  { icon: '🌟', accent: '#1A1A1A', title: 'Subscription Value Confirmed',   detail: 'Subscribed customers show higher average order values — validating subscriptions as a core revenue lever worth expanding.' },
  { icon: '📅', accent: '#F0C040', title: 'Seasonal Peaks Drive Strategy',  detail: 'One season significantly outperforms others. Inventory and promotional pushes should be planned 6–8 weeks ahead of the peak season.' },
  { icon: '🔄', accent: '#1A1A1A', title: 'High Repeat Buyer Rate',         detail: 'A significant share qualifies as repeat buyers (>5 purchases) — the backbone of stable revenue. VIP programs are strongly recommended.' },
  { icon: '💳', accent: '#F0C040', title: 'Diverse Payment Preferences',    detail: 'No single payment method dominates. Maintaining full checkout payment diversity is essential to prevent conversion drop-off.' },
];

const steps = [
  { num: '01', icon: <Layers size={14} />, accentBg: '#1A1A1A', accentText: '#F0C040', title: 'Data Acquisition & Inspection', detail: 'Received the raw CSV with 3,900 records and 18 columns. Conducted initial inspection using Python (Pandas) to understand schema, types, nulls, and distributions.', tags: ['Python', 'Pandas', 'CSV'] },
  { num: '02', icon: <CheckCircle2 size={14} />, accentBg: '#F0C040', accentText: '#1A1A1A', title: 'Data Cleaning & Preprocessing', detail: 'Handled missing values, standardized categorical fields, and engineered Age Group bins (18–24, 25–34, 35–49, 50–64, 65+) for segmentation.', tags: ['Pandas', 'Feature Engineering'] },
  { num: '03', icon: <Database size={14} />, accentBg: '#1A1A1A', accentText: '#F0C040', title: 'SQL Migration & Querying', detail: 'Migrated the cleaned dataset into PostgreSQL via SQLAlchemy. Executed 10 structured queries covering revenue, segmentation, top products, shipping, and subscriptions.', tags: ['PostgreSQL', 'SQLAlchemy'] },
  { num: '04', icon: <FlaskConical size={14} />, accentBg: '#F0C040', accentText: '#1A1A1A', title: 'Exploratory Data Analysis', detail: 'Performed EDA using Matplotlib and Seaborn — visualizing distributions, Pearson correlations, and seasonal trends via heatmaps and box plots.', tags: ['Matplotlib', 'Seaborn', 'Jupyter'] },
  { num: '05', icon: <Monitor size={14} />, accentBg: '#1A1A1A', accentText: '#F0C040', title: 'Interactive Dashboard', detail: 'Built this dashboard with server-side CSV parsing in Next.js App Router, passing live aggregations to Recharts components. Zero hardcoded values.', tags: ['Next.js', 'Recharts', 'TypeScript'] },
];

const dataFields = [
  { label: 'Customer ID',         desc: 'Unique identifier per customer' },
  { label: 'Age',                  desc: 'Customer age (18–70 years)' },
  { label: 'Gender',               desc: 'Male / Female' },
  { label: 'Item Purchased',       desc: 'Specific product name' },
  { label: 'Category',             desc: 'Clothing, Footwear, Accessories, Outerwear' },
  { label: 'Purchase Amount (USD)',desc: 'Transaction value ($20–$100)' },
  { label: 'Location',             desc: 'US State of the customer' },
  { label: 'Season',               desc: 'Spring, Summer, Fall, Winter' },
  { label: 'Review Rating',        desc: 'Product rating (1.0–5.0)' },
  { label: 'Subscription Status',  desc: 'Yes / No' },
  { label: 'Shipping Type',        desc: 'Standard, Express, Free, 2-Day, etc.' },
  { label: 'Discount Applied',     desc: 'Yes / No' },
  { label: 'Payment Method',       desc: 'Credit Card, PayPal, Venmo, Cash, etc.' },
  { label: 'Purchase Frequency',   desc: 'Weekly, Monthly, Quarterly, etc.' },
  { label: 'Previous Purchases',   desc: 'Count of past purchases (loyalty signal)' },
];

function Section({ icon, title, subtitle, children, delay = '0ms' }: {
  icon: React.ReactNode; title: string; subtitle?: string; children: React.ReactNode; delay?: string;
}) {
  return (
    <section className="report-section animate-fade-in-up p-6" style={{ animationDelay: delay }}>
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0C040] text-[#1A1A1A]">
          {icon}
        </div>
        <div>
          <h2 className="text-base font-black text-[#1A1A1A]">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-[#9CA3AF]">{subtitle}</p>}
        </div>
      </div>
      <div className="mb-5 h-px w-full rounded-full bg-black/6" />
      {children}
    </section>
  );
}

export default function ReportPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-5">

      {/* ── HERO BANNER ── */}
      <div className="card animate-fade-in-up overflow-hidden p-7">
        <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#F0C040]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-black/4 blur-3xl" />

        <div className="relative">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#F0C040]/20 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4A800] animate-pulse-dot" />
            <span className="text-[10px] font-black uppercase tracking-widest text-[#7A6000]">Analytics Project #1</span>
          </div>

          <h1 className="text-3xl font-black leading-tight text-[#1A1A1A] sm:text-4xl">
            Customer Shopping{' '}
            <span className="relative">
              Behavior
              <span className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-[#F0C040]" />
            </span>{' '}
            & Churn Analysis
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#6B6B6B]">
            A complete end-to-end data analytics project spanning data ingestion, PostgreSQL querying,
            Python EDA, and this interactive Next.js analytics dashboard.
          </p>

          {/* Stats row */}
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { val: '3,900', lbl: 'Customers' },
              { val: '18',    lbl: 'Features'  },
              { val: '10',    lbl: 'SQL Queries'},
              { val: '5',     lbl: 'Chart Types'},
            ].map(({ val, lbl }) => (
              <div key={lbl} className="rounded-xl border border-black/8 bg-black/3 px-4 py-2 text-center">
                <p className="text-lg font-black text-[#1A1A1A]">{val}</p>
                <p className="text-[10px] font-medium text-[#9CA3AF]">{lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── OVERVIEW ── */}
      <Section icon={<Target size={18} />} title="Project Overview" subtitle="Goals, objectives, and key outcomes" delay="80ms">
        <div className="space-y-3 text-sm leading-relaxed text-[#6B6B6B]">
          <p>This project investigates the purchasing patterns, demographic profiles, and behavioral tendencies of <span className="font-bold text-[#1A1A1A]">3,900 retail customers</span>. The primary goal is to surface actionable insights for data-driven marketing, inventory, and retention decisions.</p>
          <p>The analysis centers on three objectives: <span className="font-semibold text-[#3B3B3B]">(1)</span> identifying revenue drivers across categories and seasons; <span className="font-semibold text-[#3B3B3B]">(2)</span> segmenting customers into New, Returning, and Loyal groups; <span className="font-semibold text-[#3B3B3B]">(3)</span> evaluating how subscriptions, discounts, and payment behavior impact revenue.</p>
          <p>The deliverable is this self-service interactive dashboard built with Next.js and Recharts — giving stakeholders live, data-backed answers with no spreadsheets required.</p>
        </div>
      </Section>

      {/* ── DATA DESCRIPTION ── */}
      <Section icon={<Database size={18} />} title="Data Description" subtitle="Dataset structure and 15 key features" delay="160ms">
        <p className="mb-4 text-sm leading-relaxed text-[#6B6B6B]">
          The dataset contains <span className="font-bold text-[#1A1A1A]">3,900 records</span> from a simulated retail environment — 18 columns covering demographics, product details, and transactional metadata.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {dataFields.map(({ label, desc }, i) => (
            <div
              key={label}
              className="animate-fade-in-up rounded-xl border-l-2 border border-black/5 bg-[#F7F6F1] px-3 py-2.5 hover:bg-[#F0EFE8] transition-colors"
              style={{ borderLeftColor: i % 3 === 0 ? '#1A1A1A' : i % 3 === 1 ? '#F0C040' : '#D1D5DB', animationDelay: `${200 + i * 30}ms` }}
            >
              <p className="text-xs font-bold text-[#1A1A1A]">{label}</p>
              <p className="text-[10px] text-[#9CA3AF] mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── METHODOLOGY — TIMELINE ── */}
      <Section icon={<GitBranch size={18} />} title="Methodology" subtitle="5-step data analytics lifecycle" delay="240ms">
        <div className="relative">
          <div className="timeline-line" />
          <ol className="space-y-0">
            {steps.map(({ num, icon, accentBg, accentText, title, detail, tags }, i) => (
              <li key={num} className="animate-fade-in-left relative flex gap-5 pb-7 last:pb-0" style={{ animationDelay: `${300 + i * 90}ms` }}>
                <div className="relative z-10 flex shrink-0 flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/8 text-xs font-black shadow-sm"
                    style={{ backgroundColor: accentBg, color: accentText }}>
                    {icon}
                  </div>
                </div>
                <div className="flex-1 rounded-xl border border-black/6 bg-[#F7F6F1] p-4 transition-all hover:border-black/12 hover:bg-[#F0EFE8] hover:-translate-y-0.5 hover:shadow-sm">
                  <p className="text-[9px] font-black uppercase tracking-widest text-[#9CA3AF] mb-1">STEP {num}</p>
                  <p className="text-sm font-black text-[#1A1A1A]">{title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B6B6B]">{detail}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map(tag => (
                      <span key={tag} className="rounded-md bg-black/6 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#6B6B6B]">{tag}</span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ── TOOLS ── */}
      <Section icon={<Code2 size={18} />} title="Software & Tools Used" subtitle="Full technology stack" delay="320ms">
        <div className="flex flex-wrap gap-2">
          {tools.map(({ name, color }, i) => (
            <span key={name} className={`tool-badge animate-scale-in rounded-full border px-3 py-1.5 text-xs font-bold ${color}`} style={{ animationDelay: `${400 + i * 35}ms` }}>
              {name}
            </span>
          ))}
        </div>
      </Section>

      {/* ── KEY FINDINGS ── */}
      <Section icon={<Lightbulb size={18} />} title="Key Findings & Recommendations" subtitle="Primary insights from the dataset" delay="400ms">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {findings.map(({ icon, accent, title, detail }, i) => (
            <div
              key={title}
              className="finding-card animate-fade-in-up relative overflow-hidden rounded-xl border border-black/6 bg-[#F7F6F1] p-4"
              style={{ animationDelay: `${480 + i * 70}ms` }}
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl" style={{ backgroundColor: accent }} />
              <p className="mb-2.5 text-2xl">{icon}</p>
              <p className="text-sm font-black text-[#1A1A1A]">{title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B6B6B]">{detail}</p>
            </div>
          ))}
        </div>
      </Section>

    </div>
  );
}
