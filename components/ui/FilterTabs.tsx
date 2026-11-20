'use client';
import { memo } from 'react';

interface FilterTabsProps {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
}

const FilterTabs = memo(function FilterTabs({ tabs, active, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-4" role="group" aria-label="Filter results">
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab}
          onClick={() => onChange(tab)}
          aria-pressed={active === tab}
          className={`min-h-11 border-b pb-2 font-Silkscreen text-xs uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start ${
            active === tab
              ? 'border-accent-sunset-start text-white'
              : 'border-white/10 text-white/60 hover:border-white/40 hover:text-white'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
});

FilterTabs.displayName = 'FilterTabs';

export default FilterTabs;
