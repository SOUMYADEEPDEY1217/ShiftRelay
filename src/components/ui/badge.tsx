import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'emerald' | 'rose' | 'amber';
}

const BADGE_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-zinc-900 border-zinc-800 text-zinc-300',
  emerald: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
  rose: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
  amber: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
};

export function Badge({ variant = 'default', className = '', ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded border ${BADGE_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}
