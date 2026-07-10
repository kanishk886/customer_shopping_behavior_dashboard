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
    <div className={`qa-card overflow-hidden ${open ? 'open' : ''}`}>
      {/* Question Row */}
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left"
      >
        {/* Number badge */}
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black transition-all ${
            open
              ? 'bg-[#1A1A1A] text-[#F0C040]'
              : 'bg-black/6 text-[#6B6B6B] group-hover:bg-black/10'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Question text */}
        <p
          className={`flex-1 text-sm font-semibold transition-colors ${
            open ? 'text-[#1A1A1A]' : 'text-[#3B3B3B]'
          }`}
        >
          {item.question}
        </p>

        {/* Tag + chevron */}
        <div className="flex shrink-0 items-center gap-2">
          {item.tag && (
            <span className={`hidden rounded-full px-2.5 py-0.5 text-[10px] font-bold sm:block ${
              open ? 'bg-[#F0C040]/25 text-[#7A6000]' : 'bg-black/6 text-[#9CA3AF]'
            }`}>
              {item.tag}
            </span>
          )}
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-lg transition-all ${
              open ? 'bg-[#1A1A1A] text-white' : 'bg-black/6 text-[#6B6B6B]'
            }`}
          >
            {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </span>
        </div>
      </button>

      {/* Answer */}
      {open && (
        <div className="border-t border-black/6 px-5 py-4">
          <div className="mb-3 h-0.5 w-8 rounded-full bg-[#F0C040]" />
          <p className="text-sm leading-relaxed text-[#6B6B6B]">{item.answer}</p>
        </div>
      )}
    </div>
  );
}
