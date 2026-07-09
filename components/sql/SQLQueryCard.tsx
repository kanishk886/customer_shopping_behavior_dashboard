'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check, Terminal } from 'lucide-react';
import { SQLQuery } from '@/lib/sql';

// ─── SQL Keyword Highlighting ─────────────────────────────────────────────────
// Tokenises raw SQL into spans with colour classes — no heavy library needed.

const KEYWORDS = [
  'SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'JOIN',
  'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'ON', 'AS', 'WITH', 'CASE',
  'WHEN', 'THEN', 'ELSE', 'END', 'AND', 'OR', 'NOT', 'IN', 'BETWEEN',
  'LIMIT', 'OFFSET', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP',
  'ALTER', 'TABLE', 'INTO', 'VALUES', 'SET', 'DISTINCT', 'UNION', 'ALL',
  'PARTITION BY', 'OVER', 'ROW_NUMBER', 'RANK', 'SUM', 'AVG', 'COUNT',
  'MAX', 'MIN', 'ROUND', 'COALESCE', 'NULLIF', 'CAST', 'EXTRACT',
];

function highlightSQL(sql: string): string {
  // Escape HTML first
  let result = sql
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Strings (single-quoted) — violet
  result = result.replace(/'([^']*)'/g, '<span class="sql-string">\'$1\'</span>');

  // Numbers — amber
  result = result.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="sql-number">$1</span>');

  // Comments (-- ...) — slate
  result = result.replace(/(--[^\n]*)/g, '<span class="sql-comment">$1</span>');

  // Keywords — case-insensitive, whole word match
  const kwPattern = new RegExp(
    `\\b(${KEYWORDS.map((k) => k.replace(/ /g, '\\s+')).join('|')})\\b`,
    'gi'
  );
  result = result.replace(kwPattern, (m) => `<span class="sql-keyword">${m}</span>`);

  // Functions/identifiers before ( — cyan
  result = result.replace(/\b([A-Z_][A-Z0-9_]*)(?=\s*\()/gi, (m) =>
    m.match(kwPattern) ? m : `<span class="sql-fn">${m}</span>`
  );

  return result;
}

// ─── Complexity Badge ─────────────────────────────────────────────────────────

const COMPLEXITY_STYLES: Record<SQLQuery['complexity'], string> = {
  Basic: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  Intermediate: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  Advanced: 'bg-rose-500/15 text-rose-400 border-rose-500/20',
};

// ─── Component ────────────────────────────────────────────────────────────────

interface Props {
  query: SQLQuery;
}

export default function SQLQueryCard({ query }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(query.sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlighted = highlightSQL(query.sql);

  return (
    <div
      className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
        open
          ? 'border-violet-500/40 bg-[#0f0f1e] shadow-lg shadow-violet-500/10'
          : 'border-white/6 bg-[#0f0f1e] hover:border-white/12'
      }`}
    >
      {/* ── Header Row ── */}
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left"
      >
        {/* Question number */}
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
            open
              ? 'bg-violet-600 text-white shadow-sm shadow-violet-500/40'
              : 'bg-white/5 text-slate-400 group-hover:bg-violet-600/20 group-hover:text-violet-300'
          }`}
        >
          Q{query.id}
        </span>

        {/* Question text */}
        <p
          className={`flex-1 text-sm font-medium leading-snug transition-colors ${
            open ? 'text-violet-200' : 'text-slate-300 group-hover:text-white'
          }`}
        >
          {query.question}
        </p>

        {/* Right — complexity badge + chevron */}
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`hidden rounded-full border px-2.5 py-0.5 text-[10px] font-semibold sm:block ${
              COMPLEXITY_STYLES[query.complexity]
            }`}
          >
            {query.complexity}
          </span>
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-all ${
              open ? 'bg-violet-600/20 text-violet-300' : 'bg-white/5 text-slate-500'
            }`}
          >
            {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </span>
        </div>
      </button>

      {/* ── SQL Code Block ── */}
      {open && (
        <div className="border-t border-white/5">
          {/* Code toolbar */}
          <div className="flex items-center justify-between border-b border-white/5 bg-[#080814] px-4 py-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Terminal size={12} className="text-violet-400" />
              <span className="font-mono">PostgreSQL</span>
              <span className="text-slate-600">·</span>
              <span>{query.sql.split('\n').length} lines</span>
            </div>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                copied
                  ? 'bg-emerald-600/20 text-emerald-400'
                  : 'bg-white/5 text-slate-400 hover:bg-violet-600/20 hover:text-violet-300'
              }`}
            >
              {copied ? (
                <>
                  <Check size={11} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={11} />
                  Copy SQL
                </>
              )}
            </button>
          </div>

          {/* Syntax-highlighted SQL */}
          <div className="overflow-x-auto bg-[#060610] p-4">
            <pre className="text-xs leading-6 font-mono">
              <code
                className="sql-block"
                dangerouslySetInnerHTML={{ __html: highlighted }}
              />
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
