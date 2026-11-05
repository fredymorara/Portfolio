'use client';
import { memo } from 'react';

interface FilterTabsProps {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
}

const FilterTabs = memo(function FilterTabs({ tabs, active, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter results">
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab}
          onClick={() => onChange(tab)}
          aria-pressed={active === tab}
          className={`min-h-11 px-4 py-2 rounded-full text-xs font-Silkscreen uppercase tracking-widest transition-all duration-300 border sm:px-5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start ${
            active === tab
              ? 'bg-white text-black border-white'
              : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20'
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
