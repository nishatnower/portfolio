'use client';

import { cn } from '@/lib/utils';

export interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface FilterTabsProps<T extends string> {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div role="tablist" className={cn('flex flex-wrap justify-center gap-2 sm:gap-3', className)}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-xl px-4 py-2 text-xs font-medium transition sm:px-5 sm:py-2.5 sm:text-sm',
              active
                ? 'bg-gradient-to-r from-brand-600 to-cyan-500 text-white shadow-lg shadow-brand-600/20'
                : 'glass hover:bg-white/10',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
