'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface AccordionProps {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-[#111216] border border-zinc-800/90 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full px-4 py-3 flex items-center justify-between font-mono text-xs text-zinc-300 hover:bg-zinc-900/60 transition-colors duration-150 cursor-pointer"
      >
        <span className="flex items-center gap-2">{title}</span>
        {open ? (
          <ChevronDown className="h-4 w-4 text-zinc-500" />
        ) : (
          <ChevronRight className="h-4 w-4 text-zinc-500" />
        )}
      </button>
      {open && (
        <div className="border-t border-zinc-800 bg-zinc-950 p-4 overflow-x-auto">
          {children}
        </div>
      )}
    </div>
  );
}
