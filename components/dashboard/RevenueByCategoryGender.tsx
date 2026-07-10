'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import ChartCard from '@/components/ui/ChartCard';
import { CategoryGenderRevenue } from '@/lib/data';

// Custom dark tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-black/8 bg-white px-3 py-2 shadow-xl text-xs">
        <p className="mb-1.5 font-semibold text-[#1A1A1A]">{label}</p>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.fill }} />
            <span className="text-[#6B6B6B]">{p.dataKey}:</span>
            <span className="font-medium text-[#1A1A1A]">${p.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

interface Props {
  data: CategoryGenderRevenue[];
}

export default function RevenueByCategoryGender({ data }: Props) {
  return (
    <ChartCard
      title="Revenue by Category & Gender"
      subtitle="Stacked comparison across all product categories"
      badge="Stacked Bar"
    >
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }} barSize={20}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis
            dataKey="category"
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
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, color: '#6B6B6B', paddingTop: 8 }}
          />
          <Bar dataKey="Male" stackId="a" fill="#7c3aed" radius={[0, 0, 0, 0]} />
          <Bar dataKey="Female" stackId="a" fill="#06b6d4" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
