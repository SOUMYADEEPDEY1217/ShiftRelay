import React from 'react';

export type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className = '', ...props }: CardProps) {
  return (
    <div
      className={`bg-[#111216] border border-zinc-800/90 rounded-xl ${className}`}
      {...props}
    />
  );
}
