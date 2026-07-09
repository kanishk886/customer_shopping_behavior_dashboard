'use client';

import { usePathname } from 'next/navigation';

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Overview of customer shopping behavior & revenue metrics' },
  '/insights': { title: 'Insight Q&A', subtitle: '10 key analytical questions answered from the dataset' },
  '/sql-queries': { title: 'SQL Queries', subtitle: 'All 10 PostgreSQL analytical queries with syntax highlighting' },
  '/report': { title: 'Project Report', subtitle: 'Full data analytics lifecycle report & methodology' },
};

export default function TopBar() {
  const pathname = usePathname();
  const page = PAGE_TITLES[pathname] ?? PAGE_TITLES['/'];

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-white/5 bg-[#080d1a]/85 px-6 backdrop-blur-md">
      {/* Page Title (with mobile left padding for hamburger) */}
      <div className="flex flex-1 flex-col pl-10 lg:pl-0">
        <h1 className="text-base font-semibold text-white leading-tight">{page.title}</h1>
        <p className="hidden text-xs text-slate-400 sm:block">{page.subtitle}</p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">

        {/* Avatar */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-purple-700 text-xs font-bold text-white shadow-md shadow-violet-600/30">
          K
        </div>
      </div>
    </header>
  );
}
