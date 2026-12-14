'use client';

import React from 'react';

interface DrawerProps {
  open: boolean;
  children: React.ReactNode;
}

export function Drawer({ open, children }: DrawerProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
      <div className="bg-[#0C0D10] border-l border-zinc-800 w-full max-w-xl h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
