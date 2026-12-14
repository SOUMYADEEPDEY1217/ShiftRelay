'use client';

import React from 'react';

interface SwitchPillProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  onLabel: string;
  offLabel: string;
}

export function SwitchPill({
  checked,
  onCheckedChange,
  onLabel,
  offLabel,
}: SwitchPillProps) {
  return (
    <button
      type="button"
      onClick={() => onCheckedChange(!checked)}
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border transition-colors duration-150 cursor-pointer ${
        checked
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
          : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          checked ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
        }`}
      />
      <span>{checked ? onLabel : offLabel}</span>
    </button>
  );
}
