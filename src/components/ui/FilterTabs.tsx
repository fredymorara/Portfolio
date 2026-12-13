'use client';
import { memo } from 'react';

export interface FilterTabItem {
  label: string;
  count?: number;
}

interface FilterTabsProps {
  tabs: Array<string | FilterTabItem>;
  active: string;
  onChange: (tab: string) => void;
}

const FilterTabs = memo(function FilterTabs({ tabs, active, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-4" role="group" aria-label="Filter results">
      {tabs.map((item) => {
        const label = typeof item === 'string' ? item : item.label;
        const count = typeof item === 'string' ? undefined : item.count;
        const isActive = active === label;

        return (
          <button
            type="button"
            key={label}
            onClick={() => onChange(label)}
            aria-pressed={isActive}
            className={`inline-flex min-h-11 items-center gap-2 border-b pb-2 font-Silkscreen text-xs uppercase tracking-[0.2em] transition-[color,border-color,transform] duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start ${
              isActive
                ? 'border-accent-sunset-start text-white'
                : 'border-white/10 text-white/55 hover:border-white/40 hover:text-white'
            }`}
          >
            <span>{label}</span>
            {count !== undefined && (
              <span className={isActive ? 'text-accent-sunset-start' : 'text-white/35'}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
});

FilterTabs.displayName = 'FilterTabs';

export default FilterTabs;
