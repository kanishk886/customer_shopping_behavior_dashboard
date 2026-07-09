'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
} from 'recharts';
import ChartCard from '@/components/ui/ChartCard';
import { SeasonRevenue } from '@/lib/data';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#111b33] px-3 py-2 shadow-xl text-xs">
        <p className="mb-1 font-semibold text-slate-200">{label}</p>
        <p className="text-slate-400">
          Revenue: <span className="text-white font-medium">${payload[0].value.toLocaleString()}</span>
        </p>
        <p className="text-slate-400">
          Transactions: <span className="text-white font-medium">{payload[0].payload.transactions.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

interface Props {
  data: SeasonRevenue[];
}

export default function SeasonalRevenueTrend({ data }: Props) {
  return (
    <ChartCard
      title="Seasonal Revenue Trend"
      subtitle="Revenue flow across Spring → Summer → Fall → Winter"
      badge="Area Chart"
    >
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 10, right: 5, left: -10, bottom: 5 }}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="season"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(124,58,237,0.3)', strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#7c3aed"
            strokeWidth={2.5}
            fill="url(#revenueGradient)"
            dot={{ fill: '#7c3aed', r: 4, strokeWidth: 2, stroke: '#0d1425' }}
            activeDot={{ r: 6, fill: '#a78bfa', stroke: '#7c3aed', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
