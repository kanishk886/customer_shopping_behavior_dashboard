'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check, Terminal } from 'lucide-react';
import { SQLQuery } from '@/lib/sql';

// ─── SQL Keyword Highlighting ─────────────────────────────────────────────────

const KEYWORDS = [
  'SELECT','FROM','WHERE','GROUP BY','ORDER BY','HAVING','JOIN','LEFT JOIN',
  'RIGHT JOIN','INNER JOIN','ON','AS','WITH','CASE','WHEN','THEN','ELSE','END',
  'AND','OR','NOT','IN','BETWEEN','LIMIT','OFFSET','INSERT','UPDATE','DELETE',
  'CREATE','DROP','ALTER','TABLE','INTO','VALUES','SET','DISTINCT','UNION','ALL',
  'PARTITION BY','OVER','ROW_NUMBER','RANK','SUM','AVG','COUNT','MAX','MIN',
  'ROUND','COALESCE','NULLIF','CAST','EXTRACT',
];

function highlightSQL(sql: string): string {
  let r = sql.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  r = r.replace(/'([^']*)'/g, '<span class="sql-string">\'$1\'</span>');
  r = r.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="sql-number">$1</span>');
  r = r.replace(/(--[^\n]*)/g, '<span class="sql-comment">$1</span>');
  const kwPat = new RegExp(`\\b(${KEYWORDS.map(k => k.replace(/ /g,'\\s+')).join('|')})\\b`,'gi');
  r = r.replace(kwPat, m => `<span class="sql-keyword">${m}</span>`);
  r = r.replace(/\b([A-Z_][A-Z0-9_]*)(?=\s*\()/gi, m =>
    m.match(kwPat) ? m : `<span class="sql-fn">${m}</span>`);
  return r;
}

// ─── Complexity Badge ─────────────────────────────────────────────────────────

const COMPLEXITY_STYLES: Record<SQLQuery['complexity'], string> = {
  Basic:        'bg-emerald-100 text-emerald-700 border-emerald-200',
  Intermediate: 'bg-amber-100  text-amber-700  border-amber-200',
  Advanced:     'bg-rose-100   text-rose-700   border-rose-200',
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function SQLQueryCard({ query }: { query: SQLQuery }) {
  const [open,   setOpen]   = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(query.sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`sql-card overflow-hidden ${open ? 'open' : ''}`}>

      {/* ── Header ── */}
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left"
      >
        {/* Q number */}
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-black transition-all ${
            open ? 'bg-[#1A1A1A] text-[#F0C040]' : 'bg-black/6 text-[#6B6B6B]'
          }`}
        >
          Q{query.id}
        </span>

        {/* Question */}
        <p className={`flex-1 text-sm font-semibold transition-colors ${
          open ? 'text-[#1A1A1A]' : 'text-[#3B3B3B]'
        }`}>
          {query.question}
        </p>

        {/* Complexity + chevron */}
        <div className="flex shrink-0 items-center gap-2">
          <span className={`hidden rounded-full border px-2.5 py-0.5 text-[10px] font-bold sm:block ${COMPLEXITY_STYLES[query.complexity]}`}>
            {query.complexity}
          </span>
          <span className={`flex h-7 w-7 items-center justify-center rounded-lg transition-all ${
            open ? 'bg-[#1A1A1A] text-white' : 'bg-black/6 text-[#6B6B6B]'
          }`}>
            {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </span>
        </div>
      </button>

      {/* ── SQL Block ── */}
      {open && (
        <div className="border-t border-black/6">
          {/* Toolbar */}
          <div className="flex items-center justify-between bg-[#F7F6F1] px-4 py-2 border-b border-black/5">
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
              <Terminal size={11} className="text-[#1A1A1A]" />
              <span className="font-mono font-semibold text-[#6B6B6B]">PostgreSQL</span>
              <span className="text-[#D1D5DB]">·</span>
              <span>{query.sql.split('\n').length} lines</span>
            </div>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                copied
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-black/6 text-[#6B6B6B] hover:bg-[#1A1A1A] hover:text-white'
              }`}
            >
              {copied ? <><Check size={10} /> Copied!</> : <><Copy size={10} /> Copy SQL</>}
            </button>
          </div>

          {/* Code */}
          <div className="overflow-x-auto bg-[#F4F3EE] p-4">
            <pre className="text-xs leading-6 font-mono">
              <code className="sql-block" dangerouslySetInnerHTML={{ __html: highlightSQL(query.sql) }} />
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
