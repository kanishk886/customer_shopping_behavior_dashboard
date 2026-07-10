'use client';

interface FilterSlicerProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
  colorMap?: Record<string, string>;
}

export default function FilterSlicer({
  label,
  options,
  selected,
  onChange,
  colorMap,
}: FilterSlicerProps) {
  const allSelected = selected.length === 0;

  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      const next = selected.filter((s) => s !== opt);
      onChange(next); // empty = All
    } else {
      onChange([...selected, opt]);
    }
  };

  const selectAll = () => onChange([]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="shrink-0 text-[10px] font-black uppercase tracking-widest text-[#9CA3AF]">
        {label}:
      </span>

      {/* All button */}
      <button
        onClick={selectAll}
        className={`rounded-full border px-3 py-1 text-xs font-bold transition-all duration-150 ${
          allSelected
            ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white shadow-sm'
            : 'border-black/10 bg-white text-[#6B6B6B] hover:border-black/20 hover:text-[#1A1A1A]'
        }`}
      >
        All
      </button>

      {/* Individual options */}
      {options.map((opt) => {
        const active = selected.includes(opt);
        const accent = colorMap?.[opt];
        return (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`rounded-full border px-3 py-1 text-xs font-bold transition-all duration-150 ${
              active
                ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white shadow-sm'
                : 'border-black/10 bg-white text-[#6B6B6B] hover:border-black/20 hover:text-[#1A1A1A]'
            }`}
            style={
              active && accent
                ? { backgroundColor: accent, borderColor: accent }
                : undefined
            }
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
