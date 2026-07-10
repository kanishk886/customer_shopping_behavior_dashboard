// SQL Queries Page — Server Component (Light Theme)
import { parseSQLQueries } from '@/lib/sql';
import SQLQueryCard from '@/components/sql/SQLQueryCard';
import { Database, Info } from 'lucide-react';

const COMPLEXITY_INFO = [
  { label: 'Basic',        color: 'bg-emerald-100 text-emerald-700 border-emerald-200', desc: 'Simple SELECT, GROUP BY' },
  { label: 'Intermediate', color: 'bg-amber-100  text-amber-700  border-amber-200',  desc: 'Subqueries, CASE expressions' },
  { label: 'Advanced',     color: 'bg-rose-100   text-rose-700   border-rose-200',   desc: 'CTEs, Window functions' },
];

export default function SQLQueriesPage() {
  const queries          = parseSQLQueries();
  const basicCount       = queries.filter(q => q.complexity === 'Basic').length;
  const intermediateCount = queries.filter(q => q.complexity === 'Intermediate').length;
  const advancedCount    = queries.filter(q => q.complexity === 'Advanced').length;

  return (
    <div className="mx-auto max-w-4xl space-y-5">

      {/* ── Page Header ── */}
      <div className="card animate-fade-in-up overflow-hidden p-6">
        {/* Yellow glow */}
        <div className="pointer-events-none absolute -top-8 -right-8 h-36 w-36 rounded-full bg-[#F0C040]/20 blur-3xl" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          {/* Title */}
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F0C040]">
              <Database size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">PostgreSQL</p>
              <h1 className="mt-0.5 text-xl font-black text-[#1A1A1A]">SQL Query Bank</h1>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                {queries.length} analytical queries from{' '}
                <span className="font-mono font-semibold text-[#6B6B6B]">postgre database.sql</span>
              </p>
            </div>
          </div>

          {/* Count pills */}
          <div className="flex flex-wrap gap-2 sm:shrink-0">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-center">
              <p className="text-lg font-black text-emerald-700">{basicCount}</p>
              <p className="text-[10px] font-semibold text-emerald-500">Basic</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-center">
              <p className="text-lg font-black text-amber-700">{intermediateCount}</p>
              <p className="text-[10px] font-semibold text-amber-500">Intermediate</p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-center">
              <p className="text-lg font-black text-rose-700">{advancedCount}</p>
              <p className="text-[10px] font-semibold text-rose-500">Advanced</p>
            </div>
          </div>
        </div>

        {/* Complexity legend */}
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-black/6 bg-black/3 px-3 py-2">
          <Info size={11} className="shrink-0 text-[#9CA3AF]" />
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {COMPLEXITY_INFO.map(({ label, color, desc }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={`rounded-full border px-2 py-0 text-[10px] font-bold ${color}`}>{label}</span>
                <span className="text-[10px] text-[#9CA3AF]">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Query Cards ── */}
      <div className="space-y-3">
        {queries.map((query, i) => (
          <div key={query.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 40}ms` }}>
            <SQLQueryCard query={query} />
          </div>
        ))}
      </div>

      {/* ── Footer ── */}
      <div className="rounded-xl border border-black/6 bg-white/60 px-4 py-3 text-xs text-[#9CA3AF]">
        <span className="font-semibold text-[#6B6B6B]">Source:</span>{' '}
        <span className="font-mono">postgre database.sql</span>
        {' '}· Run on a <span className="font-semibold text-[#6B6B6B]">PostgreSQL</span> database seeded
        with all 3,900 records via SQLAlchemy.
      </div>
    </div>
  );
}
