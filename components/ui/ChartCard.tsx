import { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  badge?: string;
  accentColor?: 'violet' | 'cyan' | 'emerald' | 'amber';
}

/**
 * Reusable glassmorphism chart card with hover glow transition and gradient border.
 */
export default function ChartCard({
  title,
  subtitle,
  children,
  className = '',
  badge,
  accentColor = 'violet',
}: ChartCardProps) {
  const glowColors = {
    violet:  'bg-violet-600/8',
    cyan:    'bg-cyan-600/8',
    emerald: 'bg-emerald-600/8',
    amber:   'bg-amber-600/8',
  };

  const badgeColors = {
    violet:  'bg-violet-600/15 text-violet-400',
    cyan:    'bg-cyan-600/15 text-cyan-400',
    emerald: 'bg-emerald-600/15 text-emerald-400',
    amber:   'bg-amber-600/15 text-amber-400',
  };

  const accentLines = {
    violet:  'from-violet-500 to-purple-400',
    cyan:    'from-cyan-500 to-sky-400',
    emerald: 'from-emerald-500 to-green-400',
    amber:   'from-amber-500 to-orange-400',
  };

  return (
    <div
      className={`chart-card animate-fade-in-up relative overflow-hidden rounded-2xl border border-white/6 bg-[#0d1425] p-5 shadow-xl ${className}`}
    >
      {/* Animated corner glow */}
      <div
        className={`pointer-events-none absolute -top-12 -left-12 h-40 w-40 rounded-full blur-3xl ${glowColors[accentColor]}`}
      />
      <div
        className={`pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full blur-3xl ${glowColors[accentColor]}`}
      />

      {/* Header */}
      <div className="relative mb-1 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {badge && (
          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${badgeColors[accentColor]}`}>
            {badge}
          </span>
        )}
      </div>

      {/* Accent divider line */}
      <div className={`mb-4 h-px w-full bg-gradient-to-r ${accentLines[accentColor]} opacity-20`} />

      {/* Content */}
      <div className="relative">{children}</div>
    </div>
  );
}
