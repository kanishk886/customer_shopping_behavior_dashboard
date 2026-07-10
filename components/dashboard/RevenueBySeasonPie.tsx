'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import ChartCard from '@/components/ui/ChartCard';
import { SeasonRevenue } from '@/lib/data';

const SEASON_COLORS: Record<string, string> = {
  Spring: '#7c3aed',
  Summer: '#06b6d4',
  Fall: '#f59e0b',
  Winter: '#8b5cf6',
};

const RADIAN = Math.PI / 180;

// Custom label inside each slice
const renderCustomLabel = ({
  cx, cy, midAngle, innerRadius, outerRadius, percent,
}: any) => {
  const r = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="rounded-xl border border-black/8 bg-white px-3 py-2 shadow-xl text-xs">
        <p className="mb-1 font-semibold text-[#1A1A1A]">{d.season}</p>
        <p className="text-[#6B6B6B]">
          Revenue: <span className="text-[#1A1A1A] font-medium">${d.revenue.toLocaleString()}</span>
        </p>
        <p className="text-[#6B6B6B]">
          Transactions: <span className="text-[#1A1A1A] font-medium">{d.transactions}</span>
        </p>
      </div>
    );
  }
  return null;
};

interface Props {
  data: SeasonRevenue[];
}

export default function RevenueBySeasonPie({ data }: Props) {
  return (
    <ChartCard
      title="Revenue Distribution by Season"
      subtitle="Proportional share of total revenue per season"
      badge="Donut Chart"
    >
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="revenue"
            nameKey="season"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={3}
            labelLine={false}
            label={renderCustomLabel}
          >
            {data.map((entry) => (
              <Cell
                key={entry.season}
                fill={SEASON_COLORS[entry.season] ?? '#7c3aed'}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, color: '#6B6B6B' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
