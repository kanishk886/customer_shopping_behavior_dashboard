'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import ChartCard from '@/components/ui/ChartCard';
import { CategoryRevenue } from '@/lib/data';

const COLORS = ['#7c3aed', '#8b5cf6', '#06b6d4', '#0ea5e9'];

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
        <p className="text-slate-400">
          Avg Order: <span className="text-white font-medium">${payload[0].payload.avgOrder}</span>
        </p>
      </div>
    );
  }
  return null;
};

interface Props {
  data: CategoryRevenue[];
}

export default function TopCategories({ data }: Props) {
  return (
    <ChartCard
      title="Top Selling Categories"
      subtitle="Total revenue by product category"
      badge="Bar Chart"
    >
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 5, left: -10, bottom: 5 }}
          barSize={36}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="name"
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
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
