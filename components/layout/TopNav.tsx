'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Dashboard',      href: '/'           },
  { label: 'Insight Q&A',   href: '/insights'    },
  { label: 'SQL Queries',   href: '/sql-queries' },
  { label: 'Project Report', href: '/report'     },
];

export default function TopNav() {
  const pathname  = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ── Main bar ── */}
      <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-black/6 bg-white/90 px-5 backdrop-blur-md lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5 mr-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A1A1A]">
            <ShoppingBag size={15} className="text-[#F0C040]" />
          </div>
          <span className="hidden text-sm font-black tracking-tight text-[#1A1A1A] sm:block">
            ShopInsights
          </span>
        </Link>

        {/* Desktop Nav — centered */}
        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`nav-pill px-4 py-1.5 text-sm font-semibold ${
                  active ? 'nav-active' : 'text-[#6B6B6B]'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right — avatar + mobile toggle */}
        <div className="ml-auto flex items-center gap-3">
          {/* Yellow avatar */}
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0C040] text-xs font-black text-[#1A1A1A] shadow-sm">
            K
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/6 text-[#1A1A1A] lg:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {/* ── Mobile dropdown ── */}
      {open && (
        <div className="sticky top-16 z-40 border-b border-black/6 bg-white px-5 py-3 shadow-md lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#6B6B6B] hover:bg-black/5 hover:text-[#1A1A1A]'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
