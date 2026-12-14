import React from 'react';

export function Input({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-lg bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none px-3 py-2 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 ${className}`}
      {...props}
    />
  );
}

export function Textarea({
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full rounded-lg bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none px-3 py-2 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 resize-y ${className}`}
      {...props}
    />
  );
}
