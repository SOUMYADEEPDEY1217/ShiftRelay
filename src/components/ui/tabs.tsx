'use client';

import React from 'react';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedTabsProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  title?: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  title,
}: SegmentedTabsProps<T>) {
  return (
    <div
      title={title}
      className="inline-flex items-center bg-zinc-900/90 p-0.5 rounded-lg border border-zinc-800"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors duration-150 cursor-pointer ${
              active
                ? 'bg-zinc-800 text-zinc-100 shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
