'use client';

interface KPIData {
  totalRevenue:      number;
  totalTransactions: number;
  avgOrderValue:     number;
  avgCustomerAge:    number;
  subscriptionRate:  number;
  avgRating:         number;
  repeatBuyerRate:   number;
}

interface Props { data: KPIData; }

const CARDS = [
  {
    key:     'totalRevenue' as const,
    label:   'Total Revenue',
    icon:    '💰',
    format:  (v: number) => `$${v.toLocaleString('en-US')}`,
    sub:     'Combined purchase value',
    accent:  '#1A1A1A',
    textAccent: '#FFFFFF',
  },
  {
    key:     'totalTransactions' as const,
    label:   'Total Customers',
    icon:    '👥',
    format:  (v: number) => v.toLocaleString('en-US'),
    sub:     'Unique records in dataset',
    accent:  '#F0C040',
    textAccent: '#1A1A1A',
  },
  {
    key:     'subscriptionRate' as const,
    label:   'Subscription Rate',
    icon:    '⭐',
    format:  (v: number) => `${v}%`,
    sub:     'Customers with active plan',
    accent:  '#06b6d4',
    textAccent: '#FFFFFF',
  },
  {
    key:     'avgOrderValue' as const,
    label:   'Avg Order Value',
    icon:    '🛒',
    format:  (v: number) => `$${v.toFixed(2)}`,
    sub:     'Mean spend per transaction',
    accent:  '#7c3aed',
    textAccent: '#FFFFFF',
  },
  {
    key:     'avgRating' as const,
    label:   'Avg Review Rating',
    icon:    '★',
    format:  (v: number) => `${v.toFixed(1)} / 5`,
    sub:     'Mean product rating',
    accent:  '#f59e0b',
    textAccent: '#1A1A1A',
  },
  {
    key:     'repeatBuyerRate' as const,
    label:   'Repeat Buyer Rate',
    icon:    '🔄',
    format:  (v: number) => `${v}%`,
    sub:     'Customers with > 5 purchases',
    accent:  '#22c55e',
    textAccent: '#FFFFFF',
  },
  {
    key:     'avgCustomerAge' as const,
    label:   'Avg Customer Age',
    icon:    '🎂',
    format:  (v: number) => `${v} yrs`,
    sub:     'Mean age across all records',
    accent:  '#ef4444',
    textAccent: '#FFFFFF',
  },
];

export default function KPICards({ data }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
      {CARDS.map(({ key, label, icon, format, sub, accent, textAccent }, i) => {
        const value = data[key];
        return (
          <div
            key={key}
            className="animate-fade-in-up card group relative overflow-hidden p-4 transition-all duration-200 hover:-translate-y-1"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {/* Accent top bar */}
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-[20px]" style={{ backgroundColor: accent }} />

            {/* Icon badge */}
            <div
              className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl text-base font-bold shadow-sm"
              style={{ backgroundColor: accent, color: textAccent }}
            >
              {icon}
            </div>

            {/* Value */}
            <p className="text-xl font-black leading-tight text-[#1A1A1A] sm:text-2xl">
              {format(value)}
            </p>

            {/* Label */}
            <p className="mt-1 text-[10px] font-bold text-[#6B6B6B]">{label}</p>

            {/* Sub-label */}
            <p className="mt-0.5 hidden text-[9px] text-[#9CA3AF] lg:block">{sub}</p>

            {/* Progress bar (visual proportion relative to "full") */}
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-black/6">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: key === 'totalRevenue'      ? '100%'
                       : key === 'totalTransactions' ? '100%'
                       : key === 'subscriptionRate'  ? `${value}%`
                       : key === 'avgOrderValue'     ? `${Math.min(100,(value/200)*100)}%`
                       : key === 'avgRating'         ? `${(value/5)*100}%`
                       : key === 'repeatBuyerRate'   ? `${value}%`
                       : `${Math.min(100,(value/80)*100)}%`,
                  backgroundColor: accent,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
