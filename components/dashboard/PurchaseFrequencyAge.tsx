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
      <div className="rounded-xl border border-black/8 bg-white px-3 py-2 shadow-xl text-xs">
        <p className="mb-1 font-semibold text-[#1A1A1A]">Age Group: {label}</p>
        <p className="text-[#6B6B6B]">
          Customers: <span className="text-[#1A1A1A] font-medium">{d.count.toLocaleString()}</span>
        </p>
        <p className="text-[#6B6B6B]">
          Avg Spend: <span className="text-[#1A1A1A] font-medium">${d.avgSpend}</span>
        </p>
        <p className="text-[#6B6B6B]">
          Revenue: <span className="text-[#1A1A1A] font-medium">${d.revenue.toLocaleString()}</span>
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
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis
            dataKey="group"
            tick={{ fill: '#9CA3AF', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#9CA3AF', fontSize: 10 }}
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
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} label={{ position: 'top', fill: '#9CA3AF', fontSize: 10 }}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
