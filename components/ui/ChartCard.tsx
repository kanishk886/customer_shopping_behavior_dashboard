import { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  badge?: string;
}

export default function ChartCard({ title, subtitle, children, className = '', badge }: ChartCardProps) {
  return (
    <div className={`chart-card card animate-fade-in-up p-5 ${className}`}>
      {/* Header */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#1A1A1A]">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-[#9CA3AF]">{subtitle}</p>}
        </div>
        {badge && (
          <span className="shrink-0 rounded-full bg-[#F0C040]/25 px-2.5 py-0.5 text-[10px] font-bold text-[#7A6000]">
            {badge}
          </span>
        )}
      </div>

      {/* Thin separator */}
      <div className="mb-4 h-px w-full rounded-full bg-black/6" />

      {/* Content */}
      <div>{children}</div>
    </div>
  );
}
