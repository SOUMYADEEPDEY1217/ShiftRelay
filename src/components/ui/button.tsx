import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'icon';
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-zinc-100 hover:bg-white text-zinc-950 font-medium',
  secondary: 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800',
  outline: 'border border-zinc-800 bg-transparent hover:bg-zinc-900 text-zinc-200',
  ghost: 'bg-transparent hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200',
  danger: 'border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300',
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-2.5 py-1 text-xs rounded-md',
  md: 'px-3.5 py-2 text-xs rounded-lg',
  icon: 'p-1.5 rounded-md',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    />
  );
}
