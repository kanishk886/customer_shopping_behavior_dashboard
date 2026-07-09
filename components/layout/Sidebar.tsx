'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Lightbulb,
  FileText,
  ShoppingBag,
  Database,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Insight Q&A', href: '/insights', icon: Lightbulb },
  { label: 'SQL Queries', href: '/sql-queries', icon: Database },
  { label: 'Project Report', href: '/report', icon: FileText },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/5">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-600/40 animate-pulse-glow">
          <ShoppingBag size={18} className="text-white" />
          {/* Outer ring */}
          <span className="absolute inset-0 rounded-xl border border-violet-400/30 animate-border-flow" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="shimmer-text text-sm font-black">Shopping Behavior</span>
          <span className="text-[10px] text-slate-500 tracking-widest uppercase">Insights Dashboard</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
          Navigation
        </p>
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-250 ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600/25 to-violet-600/5 text-violet-200 shadow-md shadow-violet-500/15'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              {/* Active left glow bar */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-1 rounded-r-full bg-gradient-to-b from-violet-400 to-purple-500 shadow-md shadow-violet-400/60" />
              )}
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-violet-600/35 text-violet-200 shadow-sm shadow-violet-500/30'
                    : 'bg-white/5 text-slate-400 group-hover:bg-violet-600/15 group-hover:text-violet-300'
                }`}
              >
                <Icon size={16} />
              </div>
              {label}
              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-violet-400 animate-pulse-glow shadow-sm shadow-violet-400" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/5 px-5 py-4">
        <p className="text-[10px] text-slate-600">Analytics Project #1</p>
        <p className="text-[10px] text-slate-600">Dataset: 3,900 customers</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0d1425] border border-white/10 text-slate-300 lg:hidden"
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0a111e] border-r border-white/5 transition-transform duration-300 lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className="relative hidden h-full w-64 shrink-0 flex-col bg-[#0a111e] border-r border-white/5 lg:flex">
        <SidebarContent />
      </aside>
    </>
  );
}
