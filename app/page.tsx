// Dashboard Page — Server Component
// Reads CSV once server-side, passes compact records to DashboardClient
// for fully interactive client-side filtering via slicers.

import DashboardClient from '@/components/dashboard/DashboardClient';
import { getRawCompactData, getInsightData, getKPIData } from '@/lib/data';

export default function DashboardPage() {
  const allRecords = getRawCompactData();
  const kpi        = getKPIData();
  const insights   = getInsightData();

  const bars = [
    {
      label: 'Subscription Rate',
      pct:   kpi.subscriptionRate,
      dark:  true,
    },
    {
      label: 'Repeat Buyers (> 5 purchases)',
      pct:   Math.round((insights.repeatBuyersCount / insights.totalCustomers) * 100),
      dark:  false,
    },
    {
      label: `Peak Season — ${insights.peakSeason}`,
      pct:   Math.min(99, Math.round((insights.peakSeasonRevenue / (insights.totalCustomers * insights.avgPurchaseAmount)) * 100)),
      dark:  true,
    },
    {
      label: `Top Category — ${insights.topCategoryByRevenue}`,
      pct:   Math.min(99, Math.round((insights.topCategoryRevenue / kpi.totalRevenue) * 100)),
      dark:  false,
    },
  ];

  return (
    <div className="space-y-6">

      {/* ═══════════════════════════════════
          WELCOME HERO  (static — full dataset)
      ═══════════════════════════════════ */}
      <div className="card animate-fade-in-up overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#F0C040]/20 blur-3xl" />

        <div className="relative">

          {/* Welcome + progress bars — full width now */}
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9CA3AF]">
              Analytics Overview · Dataset Summary
            </p>
            <h1 className="mt-1.5 text-3xl font-black leading-tight text-[#1A1A1A] sm:text-4xl">
              Welcome in,{' '}
              <span className="relative inline-block">
                Kanishk
                <span className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-[#F0C040]" />
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[#6B6B6B]">
              {kpi.totalTransactions.toLocaleString()} customer records across 4 categories.
              Use the <span className="font-bold text-[#1A1A1A]">filter slicers below</span> to
              drill into any segment — all KPIs and charts update instantly.
            </p>

            {/* Progress bars */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {bars.map(({ label, pct, dark }, i) => (
                <div
                  key={label}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${120 + i * 80}ms` }}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#6B6B6B] truncate">{label}</span>
                    <span className="text-[11px] font-black text-[#1A1A1A] shrink-0">{pct}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-black/8 overflow-hidden">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: dark ? '#1A1A1A' : '#F0C040',
                        '--pw': `${pct}%`,
                      } as React.CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════
          INTERACTIVE SECTION
          (slicers + KPI cards + charts)
      ═══════════════════════════════════ */}
      <DashboardClient allRecords={allRecords} />

    </div>
  );
}
