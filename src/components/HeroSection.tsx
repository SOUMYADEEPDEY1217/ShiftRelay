'use client';

import React from 'react';
import { ArrowRight, Database, ShieldAlert, CheckCircle2, Rocket } from 'lucide-react';

interface HeroSectionProps {
  projectId: string;
  geniffyEnabled: boolean;
  onOpenInspector: () => void;
}

export default function HeroSection({
  projectId,
  geniffyEnabled,
  onOpenInspector,
}: HeroSectionProps) {
  function scrollToConsole() {
    const el = document.getElementById('shift-workspace');
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#050507] px-6 pt-14 pb-12 sm:px-10 sm:pt-20 sm:pb-16 text-center">
      {/* Vertical light beam & cosmic horizon arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.14),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-96 w-px bg-gradient-to-b from-white/40 via-amber-200/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-36 -translate-x-1/2 h-[420px] w-[140%] rounded-[100%] border-t border-white/15 bg-gradient-to-b from-zinc-900/40 to-transparent"
      />

      <div className="relative z-10 max-w-3xl mx-auto space-y-5">
        {/* Top pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1 text-xs font-mono text-zinc-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Path 2 // Persistent Multi-Agent Memory</span>
        </div>

        {/* Centered Headline */}
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.15]">
          ShiftRelay Memory
          <br />
          Zero-Amnesia Handovers
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Persist execution traces, dead ends, and locked architectural decisions in{' '}
          <span className="font-mono text-zinc-200">team_{projectId}</span> so every
          incoming agent starts with full context.
        </p>

        {/* Centered Dual CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={scrollToConsole}
            className="inline-flex items-center gap-2 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs px-5 py-2.5 transition-colors duration-150 cursor-pointer"
          >
            <span>Open Console</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenInspector}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 font-mono text-xs px-5 py-2.5 transition-colors duration-150 cursor-pointer"
          >
            <Database className="h-3.5 w-3.5 text-zinc-400" />
            <span>Inspect Memory</span>
          </button>
        </div>
      </div>

      {/* 3 Floating Preview Cards */}
      <div className="relative z-10 mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto text-left">
        <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/80 backdrop-blur-md p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-rose-400 flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5" />
              DEAD ENDS
            </span>
            <span className="font-mono text-[10px] text-zinc-500">AVOID RETRY</span>
          </div>
          <p className="text-xs text-zinc-300">
            Edge runtime throws missing Node <code className="font-mono">fs</code> error on{' '}
            <code className="font-mono">/api/briefing</code>.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-700/80 bg-zinc-900/70 backdrop-blur-md p-4 space-y-2 shadow-[0_0_30px_rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              SHARED SPACE
            </span>
            <span className="font-mono text-[10px] text-emerald-400">
              {geniffyEnabled ? 'GENIFFY ON' : 'GENIFFY OFF'}
            </span>
          </div>
          <p className="font-mono text-sm font-semibold text-zinc-100">
            team_{projectId}
          </p>
          <p className="text-[11px] text-zinc-400">
            Cross-agent recall &amp; live memory correction active.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/80 backdrop-blur-md p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-violet-400 flex items-center gap-1.5">
              <Rocket className="h-3.5 w-3.5" />
              NEXT PROCEDURE
            </span>
            <span className="font-mono text-[10px] text-zinc-500">PRIORITY</span>
          </div>
          <p className="text-xs text-zinc-300">
            Pull structured shift briefing via <code className="font-mono">gemini-3.5-flash-lite</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
