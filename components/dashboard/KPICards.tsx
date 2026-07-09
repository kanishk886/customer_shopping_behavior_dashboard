import { DollarSign, ShoppingCart, TrendingUp, Users, Star } from 'lucide-react';
import { KPIData } from '@/lib/data';

interface KPICardsProps {
  data: KPIData;
}

interface CardConfig {
  label: string;
  value: string;
  sub: string;
  change: string;
  icon: React.ElementType;
  gradient: string;
  iconBg: string;
  glowClass: string;
  borderHover: string;
  accentBar: string;
}

export default function KPICards({ data }: KPICardsProps) {
  const cards: CardConfig[] = [
    {
      label: 'Total Revenue',
      value: `$${data.totalRevenue.toLocaleString()}`,
      sub: 'Across all transactions',
      change: '+100%',
      icon: DollarSign,
      gradient: 'from-violet-600/25 via-purple-600/10 to-transparent',
      iconBg: 'bg-violet-600/25 text-violet-300 shadow-violet-500/30',
      glowClass: 'kpi-glow-violet',
      borderHover: 'hover:border-violet-500/40',
      accentBar: 'bg-gradient-to-r from-violet-500 to-purple-400',
    },
    {
      label: 'Total Transactions',
      value: data.totalTransactions.toLocaleString(),
      sub: 'Total customer records',
      change: '3.9k records',
      icon: ShoppingCart,
      gradient: 'from-cyan-600/25 via-sky-600/10 to-transparent',
      iconBg: 'bg-cyan-600/25 text-cyan-300 shadow-cyan-500/30',
      glowClass: 'kpi-glow-cyan',
      borderHover: 'hover:border-cyan-500/40',
      accentBar: 'bg-gradient-to-r from-cyan-500 to-sky-400',
    },
    {
      label: 'Avg Order Value',
      value: `$${data.avgOrderValue}`,
      sub: 'Per transaction average',
      change: 'Mean spend',
      icon: TrendingUp,
      gradient: 'from-emerald-600/25 via-green-600/10 to-transparent',
      iconBg: 'bg-emerald-600/25 text-emerald-300 shadow-emerald-500/30',
      glowClass: 'kpi-glow-emerald',
      borderHover: 'hover:border-emerald-500/40',
      accentBar: 'bg-gradient-to-r from-emerald-500 to-green-400',
    },
    {
      label: 'Avg Customer Age',
      value: `${data.avgCustomerAge} yrs`,
      sub: 'Mean age of all customers',
      change: 'Demographics',
      icon: Users,
      gradient: 'from-amber-600/25 via-orange-600/10 to-transparent',
      iconBg: 'bg-amber-600/25 text-amber-300 shadow-amber-500/30',
      glowClass: 'kpi-glow-amber',
      borderHover: 'hover:border-amber-500/40',
      accentBar: 'bg-gradient-to-r from-amber-500 to-orange-400',
    },
    {
      label: 'Subscription Rate',
      value: `${data.subscriptionRate}%`,
      sub: 'Customers with active plan',
      change: 'Loyalty signal',
      icon: Star,
      gradient: 'from-pink-600/25 via-fuchsia-600/10 to-transparent',
      iconBg: 'bg-pink-600/25 text-pink-300 shadow-pink-500/30',
      glowClass: 'kpi-glow-pink',
      borderHover: 'hover:border-pink-500/40',
      accentBar: 'bg-gradient-to-r from-pink-500 to-fuchsia-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map(({ label, value, sub, change, icon: Icon, gradient, iconBg, glowClass, borderHover, accentBar }, i) => (
        <div
          key={label}
          className={`animate-fade-in-up delay-${(i + 1) * 100} relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br ${gradient} bg-[#0f0f1e] p-4 shadow-xl cursor-default transition-all duration-300 ${glowClass} ${borderHover} hover:-translate-y-1`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          {/* Animated top accent bar */}
          <div className={`absolute top-0 left-0 right-0 h-0.5 ${accentBar} opacity-70`} />

          {/* Corner glow blob */}
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-white/4 blur-2xl" />
          <div className="pointer-events-none absolute -top-6 -left-6 h-16 w-16 rounded-full opacity-20 blur-2xl"
            style={{ background: accentBar.includes('violet') ? '#7c3aed' : accentBar.includes('cyan') ? '#06b6d4' : accentBar.includes('emerald') ? '#10b981' : accentBar.includes('amber') ? '#f59e0b' : '#ec4899' }}
          />

          {/* Icon */}
          <div className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl shadow-lg ${iconBg}`}>
            <Icon size={16} />
          </div>

          {/* Value */}
          <p className="text-xl font-bold tracking-tight text-white">{value}</p>

          {/* Label */}
          <p className="mt-0.5 text-xs font-semibold text-slate-300">{label}</p>

          {/* Sub */}
          <p className="mt-0.5 text-[10px] text-slate-500">{sub}</p>

          {/* Change tag */}
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5">
            <span className="text-[9px] font-medium text-slate-400">{change}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
