import React from 'react';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'error' | 'warning';
}

const ALERT_CLASSES: Record<NonNullable<AlertProps['variant']>, string> = {
  success: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
  error: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
  warning: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
};

export function Alert({ variant = 'success', className = '', ...props }: AlertProps) {
  return (
    <div
      className={`rounded-lg px-3 py-2 font-mono text-xs border ${ALERT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}
