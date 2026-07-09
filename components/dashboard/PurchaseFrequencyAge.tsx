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
import { AgeGroupData } from '@/lib/data';

const COLORS = ['#7c3aed', '#8b5cf6', '#a78bfa', '#06b6d4', '#0ea5e9'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload as AgeGroupData;
    return (
      <div className="rounded-xl border border-white/10 bg-[#111b33] px-3 py-2 shadow-xl text-xs">
        <p className="mb-1 font-semibold text-slate-200">Age Group: {label}</p>
        <p className="text-slate-400">
          Customers: <span className="text-white font-medium">{d.count.toLocaleString()}</span>
        </p>
        <p className="text-slate-400">
          Avg Spend: <span className="text-white font-medium">${d.avgSpend}</span>
        </p>
        <p className="text-slate-400">
          Revenue: <span className="text-white font-medium">${d.revenue.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

interface Props {
  data: AgeGroupData[];
}

export default function PurchaseFrequencyAge({ data }: Props) {
  return (
    <ChartCard
      title="Purchase Frequency by Age Group"
      subtitle="Number of customers and average spend segmented by age bracket"
      badge="Histogram"
    >
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
          barSize={42}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="group"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            label={{
              value: 'Customers',
              angle: -90,
              position: 'insideLeft',
              offset: 10,
              style: { fill: '#475569', fontSize: 10 },
            }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} label={{ position: 'top', fill: '#64748b', fontSize: 10 }}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
