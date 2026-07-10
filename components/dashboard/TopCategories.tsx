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
      <div className="rounded-xl border border-black/8 bg-white px-3 py-2 shadow-xl text-xs">
        <p className="mb-1 font-semibold text-[#1A1A1A]">{label}</p>
        <p className="text-[#6B6B6B]">
          Revenue: <span className="text-[#1A1A1A] font-medium">${payload[0].value.toLocaleString()}</span>
        </p>
        <p className="text-[#6B6B6B]">
          Transactions: <span className="text-[#1A1A1A] font-medium">{payload[0].payload.transactions.toLocaleString()}</span>
        </p>
        <p className="text-[#6B6B6B]">
          Avg Order: <span className="text-[#1A1A1A] font-medium">${payload[0].payload.avgOrder}</span>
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
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#9CA3AF', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#9CA3AF', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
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
