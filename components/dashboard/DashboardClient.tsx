'use client';

import { useState, useMemo } from 'react';
import { CompactRecord } from '@/lib/data';
import FilterSlicer from './FilterSlicer';
import KPICards from './KPICards';
import RevenueByCategoryGender from './RevenueByCategoryGender';
import TopCategories from './TopCategories';
import SeasonalRevenueTrend from './SeasonalRevenueTrend';
import RevenueBySeasonPie from './RevenueBySeasonPie';
import PurchaseFrequencyAge from './PurchaseFrequencyAge';

// ── Constants ──────────────────────────────────────────────────────────────────
const CATEGORIES = ['Clothing', 'Footwear', 'Accessories', 'Outerwear'];
const SEASONS    = ['Spring', 'Summer', 'Fall', 'Winter'];
const GENDERS    = ['Male', 'Female'];

const CATEGORY_COLORS: Record<string, string> = {
  Clothing:    '#1A1A1A',
  Footwear:    '#7c3aed',
  Accessories: '#06b6d4',
  Outerwear:   '#F0C040',
};
const SEASON_COLORS: Record<string, string> = {
  Spring: '#22c55e',
  Summer: '#f59e0b',
  Fall:   '#ef4444',
  Winter: '#3b82f6',
};
const GENDER_COLORS: Record<string, string> = {
  Male:   '#7c3aed',
  Female: '#06b6d4',
};

const AGE_GROUP_ORDER = ['18–24', '25–34', '35–49', '50–64', '65+'];
const SEASON_ORDER    = ['Spring', 'Summer', 'Fall', 'Winter'];

function getAgeGroup(age: number): string {
  if (age < 25) return '18–24';
  if (age < 35) return '25–34';
  if (age < 50) return '35–49';
  if (age < 65) return '50–64';
  return '65+';
}

// ── Aggregation helpers (run client-side on filtered records) ──────────────────

function computeKPI(rows: CompactRecord[]) {
  if (rows.length === 0)
    return { totalRevenue: 0, totalTransactions: 0, avgOrderValue: 0, avgCustomerAge: 0, subscriptionRate: 0, avgRating: 0, repeatBuyerRate: 0 };

  const total       = rows.length;
  const revenue     = rows.reduce((s, r) => s + r.amt, 0);
  const age         = rows.reduce((s, r) => s + r.age, 0) / total;
  const subs        = rows.filter((r) => r.sub).length;
  const validRatings = rows.filter((r) => !isNaN(r.rating) && r.rating > 0);
  const avgRating    = validRatings.length > 0
    ? validRatings.reduce((s, r) => s + r.rating, 0) / validRatings.length
    : 0;
  const repeatBuyers = rows.filter((r) => r.prev > 5).length;

  return {
    totalRevenue:      Math.round(revenue),
    totalTransactions: total,
    avgOrderValue:     Math.round((revenue / total) * 100) / 100,
    avgCustomerAge:    Math.round(age * 10) / 10,
    subscriptionRate:  Math.round((subs / total) * 1000) / 10,
    avgRating:         Math.round(avgRating * 10) / 10,
    repeatBuyerRate:   Math.round((repeatBuyers / total) * 1000) / 10,
  };
}

function computeCategoryGender(rows: CompactRecord[]) {
  const map: Record<string, { Male: number; Female: number }> = {};
  for (const r of rows) {
    if (!map[r.cat]) map[r.cat] = { Male: 0, Female: 0 };
    if (r.gen === 'Male') map[r.cat].Male += r.amt;
    else                  map[r.cat].Female += r.amt;
  }
  return Object.entries(map)
    .map(([category, v]) => ({
      category,
      Male:   Math.round(v.Male),
      Female: Math.round(v.Female),
      total:  Math.round(v.Male + v.Female),
    }))
    .sort((a, b) => b.total - a.total);
}

function computeTopCategories(rows: CompactRecord[]) {
  const map: Record<string, { revenue: number; count: number }> = {};
  for (const r of rows) {
    if (!map[r.cat]) map[r.cat] = { revenue: 0, count: 0 };
    map[r.cat].revenue += r.amt;
    map[r.cat].count   += 1;
  }
  return Object.entries(map)
    .map(([name, v]) => ({
      name,
      revenue:      Math.round(v.revenue),
      transactions: v.count,
      avgOrder:     Math.round((v.revenue / v.count) * 100) / 100,
    }))
    .sort((a, b) => b.revenue - a.revenue);
}

function computeSeasonalRevenue(rows: CompactRecord[]) {
  const map: Record<string, { revenue: number; count: number }> = {};
  for (const r of rows) {
    if (!map[r.sea]) map[r.sea] = { revenue: 0, count: 0 };
    map[r.sea].revenue += r.amt;
    map[r.sea].count   += 1;
  }
  return SEASON_ORDER.map((season) => ({
    season,
    revenue:      Math.round(map[season]?.revenue ?? 0),
    transactions: map[season]?.count ?? 0,
  }));
}

function computeAgeGroups(rows: CompactRecord[]) {
  const map: Record<string, { count: number; revenue: number }> = {};
  for (const r of rows) {
    const g = getAgeGroup(r.age);
    if (!map[g]) map[g] = { count: 0, revenue: 0 };
    map[g].count   += 1;
    map[g].revenue += r.amt;
  }
  return AGE_GROUP_ORDER.map((group) => ({
    group,
    count:    map[group]?.count ?? 0,
    revenue:  Math.round(map[group]?.revenue ?? 0),
    avgSpend: map[group] ? Math.round((map[group].revenue / map[group].count) * 100) / 100 : 0,
  }));
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function DashboardClient({ allRecords }: { allRecords: CompactRecord[] }) {
  const [selCat, setSelCat] = useState<string[]>([]);
  const [selSea, setSelSea] = useState<string[]>([]);
  const [selGen, setSelGen] = useState<string[]>([]);

  // Apply filters
  const filtered = useMemo(() => {
    return allRecords.filter((r) => {
      if (selCat.length > 0 && !selCat.includes(r.cat)) return false;
      if (selSea.length > 0 && !selSea.includes(r.sea)) return false;
      if (selGen.length > 0 && !selGen.includes(r.gen)) return false;
      return true;
    });
  }, [allRecords, selCat, selSea, selGen]);

  // Compute all aggregations from filtered rows
  const kpi         = useMemo(() => computeKPI(filtered),             [filtered]);
  const catGender   = useMemo(() => computeCategoryGender(filtered),  [filtered]);
  const topCats     = useMemo(() => computeTopCategories(filtered),   [filtered]);
  const seasonal    = useMemo(() => computeSeasonalRevenue(filtered), [filtered]);
  const ageGroups   = useMemo(() => computeAgeGroups(filtered),       [filtered]);

  const activeFilters = selCat.length + selSea.length + selGen.length;
  const totalRecords  = allRecords.length;

  return (
    <div className="space-y-5">

      {/* ═══════════════════════════════════════════════
          FILTER SLICER BAR
      ═══════════════════════════════════════════════ */}
      <div className="card animate-fade-in-up p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F0C040]">
              <svg className="h-3 w-3 text-[#1A1A1A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
              </svg>
            </div>
            <span className="text-xs font-black text-[#1A1A1A]">Filters</span>
            {activeFilters > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1A1A1A] px-1.5 text-[10px] font-black text-white">
                {activeFilters}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#9CA3AF]">
              Showing <span className="font-bold text-[#1A1A1A]">{filtered.length.toLocaleString()}</span>
              {' '}/ {totalRecords.toLocaleString()} records
            </span>
            {activeFilters > 0 && (
              <button
                onClick={() => { setSelCat([]); setSelSea([]); setSelGen([]); }}
                className="rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#6B6B6B] hover:bg-[#1A1A1A] hover:text-white transition-all"
              >
                Clear all
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <FilterSlicer
            label="Category"
            options={CATEGORIES}
            selected={selCat}
            onChange={setSelCat}
            colorMap={CATEGORY_COLORS}
          />
          <div className="h-px bg-black/5" />
          <FilterSlicer
            label="Season"
            options={SEASONS}
            selected={selSea}
            onChange={setSelSea}
            colorMap={SEASON_COLORS}
          />
          <div className="h-px bg-black/5" />
          <FilterSlicer
            label="Gender"
            options={GENDERS}
            selected={selGen}
            onChange={setSelGen}
            colorMap={GENDER_COLORS}
          />
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          KPI CARDS  (react to filters)
      ═══════════════════════════════════════════════ */}
      <KPICards data={kpi} />

      {/* ═══════════════════════════════════════════════
          CHARTS  (react to filters)
      ═══════════════════════════════════════════════ */}

      {/* Row 1 */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2 animate-fade-in-up delay-100">
          <RevenueByCategoryGender data={catGender} />
        </div>
        <div className="animate-fade-in-up delay-200">
          <RevenueBySeasonPie data={seasonal} />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="animate-fade-in-up delay-200">
          <TopCategories data={topCats} />
        </div>
        <div className="xl:col-span-2 animate-fade-in-up delay-300">
          <SeasonalRevenueTrend data={seasonal} />
        </div>
      </div>

      {/* Row 3 */}
      <div className="animate-fade-in-up delay-400">
        <PurchaseFrequencyAge data={ageGroups} />
      </div>

    </div>
  );
}
