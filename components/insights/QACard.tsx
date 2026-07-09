'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface QAItem {
  id: number;
  question: string;
  answer: string;
  tag?: string;
}

interface Props {
  item: QAItem;
  index: number;
}

export default function QACard({ item, index }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
        open
          ? 'border-violet-500/40 bg-[#0f0f1e] shadow-lg shadow-violet-500/10'
          : 'border-white/6 bg-[#0f0f1e] hover:border-white/10'
      }`}
    >
      {/* Question Row */}
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left"
      >
        {/* Question Number Badge */}
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
            open
              ? 'bg-violet-600 text-white shadow-sm shadow-violet-500/40'
              : 'bg-white/5 text-slate-400 group-hover:bg-violet-600/20 group-hover:text-violet-300'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Question Text */}
        <p
          className={`flex-1 text-sm font-medium transition-colors ${
            open ? 'text-violet-200' : 'text-slate-300 group-hover:text-white'
          }`}
        >
          {item.question}
        </p>

        {/* Tag + Chevron */}
        <div className="flex shrink-0 items-center gap-2">
          {item.tag && (
            <span className="hidden rounded-full bg-violet-600/15 px-2 py-0.5 text-[10px] font-medium text-violet-400 sm:block">
              {item.tag}
            </span>
          )}
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-lg transition-all ${
              open ? 'bg-violet-600/20 text-violet-300' : 'bg-white/5 text-slate-500'
            }`}
          >
            {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </span>
        </div>
      </button>

      {/* Answer */}
      {open && (
        <div className="border-t border-white/5 px-5 py-4">
          {/* Glow line */}
          <div className="mb-3 h-0.5 w-10 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" />
          <p className="text-sm leading-relaxed text-slate-400">{item.answer}</p>
        </div>
      )}
    </div>
  );
}
