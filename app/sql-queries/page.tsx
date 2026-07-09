// SQL Queries Page — Server Component
// Reads and parses the PostgreSQL .sql file server-side,
// then renders each Q&A pair as an interactive card.

import { parseSQLQueries } from '@/lib/sql';
import SQLQueryCard from '@/components/sql/SQLQueryCard';
import { Database, Info } from 'lucide-react';

const COMPLEXITY_INFO = [
  { label: 'Basic', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20', desc: 'Simple SELECT, GROUP BY' },
  { label: 'Intermediate', color: 'bg-amber-500/15 text-amber-400 border-amber-500/20', desc: 'Subqueries, CASE expressions' },
  { label: 'Advanced', color: 'bg-rose-500/15 text-rose-400 border-rose-500/20', desc: 'CTEs, Window functions' },
];

export default function SQLQueriesPage() {
  const queries = parseSQLQueries();

  const basicCount = queries.filter((q) => q.complexity === 'Basic').length;
  const intermediateCount = queries.filter((q) => q.complexity === 'Intermediate').length;
  const advancedCount = queries.filter((q) => q.complexity === 'Advanced').length;

  return (
    <div className="mx-auto max-w-4xl space-y-5">

      {/* ── Page Header ── */}
      <div className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/10 via-[#0f0f1e] to-cyan-600/5 p-6">
        <div className="pointer-events-none absolute -top-8 -right-8 h-40 w-40 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          {/* Title */}
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600/25 text-violet-300">
              <Database size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                PostgreSQL
              </p>
              <h1 className="mt-0.5 text-xl font-bold text-white">SQL Query Bank</h1>
              <p className="mt-1 text-xs text-slate-400">
                {queries.length} analytical queries from <span className="font-mono text-slate-300">postgre database.sql</span>
              </p>
            </div>
          </div>

          {/* Stat pills */}
          <div className="flex flex-wrap gap-2 sm:shrink-0">
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-center">
              <p className="text-lg font-bold text-emerald-400">{basicCount}</p>
              <p className="text-[10px] text-emerald-600">Basic</p>
            </div>
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-center">
              <p className="text-lg font-bold text-amber-400">{intermediateCount}</p>
              <p className="text-[10px] text-amber-600">Intermediate</p>
            </div>
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-center">
              <p className="text-lg font-bold text-rose-400">{advancedCount}</p>
              <p className="text-[10px] text-rose-600">Advanced</p>
            </div>
          </div>
        </div>

        {/* Complexity legend */}
        <div className="mt-4 flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/3 px-3 py-2">
          <Info size={11} className="shrink-0 text-slate-500" />
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {COMPLEXITY_INFO.map(({ label, color, desc }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={`rounded-full border px-2 py-0 text-[10px] font-semibold ${color}`}>
                  {label}
                </span>
                <span className="text-[10px] text-slate-500">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Query Cards ── */}
      <div className="space-y-3">
        {queries.map((query) => (
          <SQLQueryCard key={query.id} query={query} />
        ))}
      </div>

      {/* ── Footer note ── */}
      <div className="rounded-xl border border-white/5 bg-white/3 px-4 py-3 text-xs text-slate-500">
        <span className="font-semibold text-slate-400">Source file:</span>{' '}
        <span className="font-mono">Customer_Shopping_Behavior_Dashboard / postgre database.sql</span>
        {' '}· Queries run on a <span className="font-semibold text-slate-400">PostgreSQL</span> database
        seeded with all 3,900 customer records via SQLAlchemy.
      </div>
    </div>
  );
}
