import fs from 'fs';
import path from 'path';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Customer {
  id: number;
  age: number;
  gender: string;
  item: string;
  category: string;
  purchaseAmount: number;
  location: string;
  size: string;
  color: string;
  season: string;
  reviewRating: number;
  subscriptionStatus: string;
  shippingType: string;
  discountApplied: string;
  promoCodeUsed: string;
  previousPurchases: number;
  paymentMethod: string;
  frequency: string;
}

// ─── Raw Data ─────────────────────────────────────────────────────────────────

function parseCSV(): Customer[] {
  // Use relative path for Vercel deployment
  const filePath = path.join(process.cwd(), 'data', 'customer_shopping_behavior.csv');
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.replace(/\r\n/g, '\n').trim().split('\n');
  lines.shift(); // remove header row

  return lines
    .filter((line) => line.trim().length > 0)
    .map((line) => {
      const cols = line.split(',');
      return {
        id: parseInt(cols[0], 10),
        age: parseInt(cols[1], 10),
        gender: cols[2]?.trim() ?? '',
        item: cols[3]?.trim() ?? '',
        category: cols[4]?.trim() ?? '',
        purchaseAmount: parseFloat(cols[5]),
        location: cols[6]?.trim() ?? '',
        size: cols[7]?.trim() ?? '',
        color: cols[8]?.trim() ?? '',
        season: cols[9]?.trim() ?? '',
        reviewRating: parseFloat(cols[10]),
        subscriptionStatus: cols[11]?.trim() ?? '',
        shippingType: cols[12]?.trim() ?? '',
        discountApplied: cols[13]?.trim() ?? '',
        promoCodeUsed: cols[14]?.trim() ?? '',
        previousPurchases: parseInt(cols[15], 10),
        paymentMethod: cols[16]?.trim() ?? '',
        frequency: cols[17]?.trim() ?? '',
      };
    });
}

// Singleton cache — parsed once per server lifetime
let _customers: Customer[] | null = null;
function getCustomers(): Customer[] {
  if (!_customers) _customers = parseCSV();
  return _customers;
}

// ─── KPI Aggregations ─────────────────────────────────────────────────────────

export interface KPIData {
  totalRevenue: number;
  totalTransactions: number;
  avgOrderValue: number;
  avgCustomerAge: number;
  subscriptionRate: number;
}

export function getKPIData(): KPIData {
  const customers = getCustomers();
  const totalRevenue = customers.reduce((s, c) => s + c.purchaseAmount, 0);
  const totalTransactions = customers.length;
  const avgOrderValue = totalRevenue / totalTransactions;
  const avgCustomerAge = customers.reduce((s, c) => s + c.age, 0) / totalTransactions;
  const subscribers = customers.filter((c) => c.subscriptionStatus === 'Yes').length;
  const subscriptionRate = (subscribers / totalTransactions) * 100;

  return {
    totalRevenue: Math.round(totalRevenue),
    totalTransactions,
    avgOrderValue: Math.round(avgOrderValue * 100) / 100,
    avgCustomerAge: Math.round(avgCustomerAge * 10) / 10,
    subscriptionRate: Math.round(subscriptionRate * 10) / 10,
  };
}

// ─── Revenue by Category & Gender ────────────────────────────────────────────

export interface CategoryGenderRevenue {
  category: string;
  Male: number;
  Female: number;
  total: number;
}

export function getRevenueByCategoryGender(): CategoryGenderRevenue[] {
  const customers = getCustomers();
  const map: Record<string, { Male: number; Female: number }> = {};

  for (const c of customers) {
    if (!map[c.category]) map[c.category] = { Male: 0, Female: 0 };
    if (c.gender === 'Male') map[c.category].Male += c.purchaseAmount;
    else map[c.category].Female += c.purchaseAmount;
  }

  return Object.entries(map)
    .map(([category, vals]) => ({
      category,
      Male: Math.round(vals.Male),
      Female: Math.round(vals.Female),
      total: Math.round(vals.Male + vals.Female),
    }))
    .sort((a, b) => b.total - a.total);
}

// ─── Top Categories ───────────────────────────────────────────────────────────

export interface CategoryRevenue {
  name: string;
  revenue: number;
  transactions: number;
  avgOrder: number;
}

export function getTopCategories(): CategoryRevenue[] {
  const customers = getCustomers();
  const map: Record<string, { revenue: number; count: number }> = {};

  for (const c of customers) {
    if (!map[c.category]) map[c.category] = { revenue: 0, count: 0 };
    map[c.category].revenue += c.purchaseAmount;
    map[c.category].count += 1;
  }

  return Object.entries(map)
    .map(([name, v]) => ({
      name,
      revenue: Math.round(v.revenue),
      transactions: v.count,
      avgOrder: Math.round((v.revenue / v.count) * 100) / 100,
    }))
    .sort((a, b) => b.revenue - a.revenue);
}

// ─── Seasonal Revenue Trend ───────────────────────────────────────────────────

export interface SeasonRevenue {
  season: string;
  revenue: number;
  transactions: number;
}

const SEASON_ORDER = ['Spring', 'Summer', 'Fall', 'Winter'];

export function getSeasonalRevenue(): SeasonRevenue[] {
  const customers = getCustomers();
  const map: Record<string, { revenue: number; count: number }> = {};

  for (const c of customers) {
    if (!map[c.season]) map[c.season] = { revenue: 0, count: 0 };
    map[c.season].revenue += c.purchaseAmount;
    map[c.season].count += 1;
  }

  return SEASON_ORDER.map((season) => ({
    season,
    revenue: Math.round(map[season]?.revenue ?? 0),
    transactions: map[season]?.count ?? 0,
  }));
}

// ─── Purchase Frequency by Age Group ─────────────────────────────────────────

export interface AgeGroupData {
  group: string;
  count: number;
  avgSpend: number;
  revenue: number;
}

function getAgeGroup(age: number): string {
  if (age < 25) return '18–24';
  if (age < 35) return '25–34';
  if (age < 50) return '35–49';
  if (age < 65) return '50–64';
  return '65+';
}

const AGE_GROUP_ORDER = ['18–24', '25–34', '35–49', '50–64', '65+'];

export function getPurchaseFrequencyByAge(): AgeGroupData[] {
  const customers = getCustomers();
  const map: Record<string, { count: number; revenue: number }> = {};

  for (const c of customers) {
    const group = getAgeGroup(c.age);
    if (!map[group]) map[group] = { count: 0, revenue: 0 };
    map[group].count += 1;
    map[group].revenue += c.purchaseAmount;
  }

  return AGE_GROUP_ORDER.map((group) => ({
    group,
    count: map[group]?.count ?? 0,
    avgSpend: map[group] ? Math.round((map[group].revenue / map[group].count) * 100) / 100 : 0,
    revenue: Math.round(map[group]?.revenue ?? 0),
  }));
}

// ─── Insight Q&A Data ─────────────────────────────────────────────────────────

export interface InsightData {
  topCategoryByRevenue: string;
  topCategoryRevenue: number;
  avgPurchaseAmount: number;
  topGenderByRevenue: string;
  topGenderRevenue: number;
  avgCustomerAge: number;
  peakSeason: string;
  peakSeasonRevenue: number;
  paymentMethodDistribution: { method: string; count: number; pct: number }[];
  subscribersAvgSpend: number;
  nonSubscribersAvgSpend: number;
  topAgeGroupByFrequency: string;
  topAgeGroupCount: number;
  repeatBuyersCount: number;
  totalCustomers: number;
  ratingPurchaseCorrelation: number;
}

export function getInsightData(): InsightData {
  const customers = getCustomers();
  const total = customers.length;

  // Top category
  const categories = getTopCategories();
  const topCat = categories[0];

  // Gender revenue
  const genderMap: Record<string, number> = {};
  for (const c of customers) {
    genderMap[c.gender] = (genderMap[c.gender] ?? 0) + c.purchaseAmount;
  }
  const topGender = Object.entries(genderMap).sort((a, b) => b[1] - a[1])[0];

  // Avg purchase amount
  const avgPurchase = customers.reduce((s, c) => s + c.purchaseAmount, 0) / total;

  // Avg age
  const avgAge = customers.reduce((s, c) => s + c.age, 0) / total;

  // Peak season
  const seasons = getSeasonalRevenue();
  const peakSeason = [...seasons].sort((a, b) => b.revenue - a.revenue)[0];

  // Payment methods
  const payMap: Record<string, number> = {};
  for (const c of customers) {
    payMap[c.paymentMethod] = (payMap[c.paymentMethod] ?? 0) + 1;
  }
  const paymentMethodDistribution = Object.entries(payMap)
    .map(([method, count]) => ({ method, count, pct: Math.round((count / total) * 1000) / 10 }))
    .sort((a, b) => b.count - a.count);

  // Subscriber vs non-subscriber
  const subs = customers.filter((c) => c.subscriptionStatus === 'Yes');
  const nonSubs = customers.filter((c) => c.subscriptionStatus === 'No');
  const subscribersAvgSpend = subs.reduce((s, c) => s + c.purchaseAmount, 0) / subs.length;
  const nonSubscribersAvgSpend = nonSubs.reduce((s, c) => s + c.purchaseAmount, 0) / nonSubs.length;

  // Top age group by frequency
  const ageGroups = getPurchaseFrequencyByAge();
  const topAgeGroup = [...ageGroups].sort((a, b) => b.count - a.count)[0];

  // Repeat buyers (previous_purchases > 5)
  const repeatBuyers = customers.filter((c) => c.previousPurchases > 5).length;

  // Pearson correlation: review rating vs purchase amount
  const n = total;
  const sumX = customers.reduce((s, c) => s + c.reviewRating, 0);
  const sumY = customers.reduce((s, c) => s + c.purchaseAmount, 0);
  const sumXY = customers.reduce((s, c) => s + c.reviewRating * c.purchaseAmount, 0);
  const sumX2 = customers.reduce((s, c) => s + c.reviewRating ** 2, 0);
  const sumY2 = customers.reduce((s, c) => s + c.purchaseAmount ** 2, 0);
  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt((n * sumX2 - sumX ** 2) * (n * sumY2 - sumY ** 2));
  const correlation = denominator === 0 ? 0 : numerator / denominator;

  return {
    topCategoryByRevenue: topCat.name,
    topCategoryRevenue: topCat.revenue,
    avgPurchaseAmount: Math.round(avgPurchase * 100) / 100,
    topGenderByRevenue: topGender[0],
    topGenderRevenue: Math.round(topGender[1]),
    avgCustomerAge: Math.round(avgAge * 10) / 10,
    peakSeason: peakSeason.season,
    peakSeasonRevenue: peakSeason.revenue,
    paymentMethodDistribution,
    subscribersAvgSpend: Math.round(subscribersAvgSpend * 100) / 100,
    nonSubscribersAvgSpend: Math.round(nonSubscribersAvgSpend * 100) / 100,
    topAgeGroupByFrequency: topAgeGroup.group,
    topAgeGroupCount: topAgeGroup.count,
    repeatBuyersCount: repeatBuyers,
    totalCustomers: total,
    ratingPurchaseCorrelation: Math.round(correlation * 1000) / 1000,
  };
}

// ─── Compact Data for Client-Side Filtering ────────────────────────────────────
// Minimal per-record shape sent to the browser for slicer-driven re-aggregation.

export interface CompactRecord {
  cat:    string;  // category
  sea:    string;  // season
  gen:    string;  // gender
  amt:    number;  // purchaseAmount
  age:    number;  // age
  sub:    boolean; // subscriptionStatus === 'Yes'
  prev:   number;  // previousPurchases
  rating: number;  // reviewRating
}

export function getRawCompactData(): CompactRecord[] {
  return getCustomers().map((c) => ({
    cat:    c.category,
    sea:    c.season,
    gen:    c.gender,
    amt:    c.purchaseAmount,
    age:    c.age,
    sub:    c.subscriptionStatus === 'Yes',
    prev:   c.previousPurchases,
    rating: isNaN(c.reviewRating) ? 0 : c.reviewRating,
  }));
}

