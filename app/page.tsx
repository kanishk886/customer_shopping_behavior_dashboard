// Dashboard Page — Server Component
// Reads CSV data server-side, passes aggregated data to client chart components.

import KPICards from '@/components/dashboard/KPICards';
import RevenueByCategoryGender from '@/components/dashboard/RevenueByCategoryGender';
import TopCategories from '@/components/dashboard/TopCategories';
import SeasonalRevenueTrend from '@/components/dashboard/SeasonalRevenueTrend';
import RevenueBySeasonPie from '@/components/dashboard/RevenueBySeasonPie';
import PurchaseFrequencyAge from '@/components/dashboard/PurchaseFrequencyAge';
import {
  getKPIData,
  getRevenueByCategoryGender,
  getTopCategories,
  getSeasonalRevenue,
  getPurchaseFrequencyByAge,
} from '@/lib/data';

export default function DashboardPage() {
  // All computation happens server-side — zero client-side CSV parsing
  const kpi = getKPIData();
  const categoryGender = getRevenueByCategoryGender();
  const topCategories = getTopCategories();
  const seasonal = getSeasonalRevenue();
  const ageGroups = getPurchaseFrequencyByAge();

  return (
    <div className="space-y-5">
      {/* ── KPI Row ── */}
      <KPICards data={kpi} />

      {/* ── Row 1: Stacked Bar + Top Categories ── */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <RevenueByCategoryGender data={categoryGender} />
        <TopCategories data={topCategories} />
      </div>

      {/* ── Row 2: Seasonal Trend + Season Donut ── */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SeasonalRevenueTrend data={seasonal} />
        <RevenueBySeasonPie data={seasonal} />
      </div>

      {/* ── Row 3: Age Group Histogram (full width) ── */}
      <PurchaseFrequencyAge data={ageGroups} />
    </div>
  );
}
