'use client';

import React, { useState } from 'react';
import {
  Loader2,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  Terminal,
  CheckCircle2,
  ShieldAlert,
  Download,
} from 'lucide-react';
import type { AgentRole, StructuredBriefing } from '@/types/shift';
import { apiUrl } from '@/lib/api';

interface BriefingBoardProps {
  projectId: string;
  role: AgentRole;
  geniffyEnabled: boolean;
  briefing: StructuredBriefing | null;
  onBriefingLoaded: (data: StructuredBriefing) => void;
}

const QUICK_PROMPTS = [
  {
    label: 'Connect API to UI',
    cue: 'Connect frontend dashboard to /api/briefing',
  },
  {
    label: 'Deploy API route',
    cue: 'Deploy /api/briefing API route to production',
  },
  {
    label: 'Review Pitch Checklist',
    cue: 'Review 3-minute live demo and pitch checklist',
  },
];

export default function BriefingBoard({
  projectId,
  role,
  geniffyEnabled,
  briefing,
  onBriefingLoaded,
}: BriefingBoardProps) {
  const [currentTaskCue, setCurrentTaskCue] = useState(
    'Connect frontend dashboard to /api/briefing'
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rawOpen, setRawOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handlePullBriefing(e: React.FormEvent) {
    e.preventDefault();
    if (!currentTaskCue.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(apiUrl('/api/briefing'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId,
          role,
          currentTaskCue: currentTaskCue.trim(),
          geniffyEnabled,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed to pull briefing (${res.status})`);
      }

      const data: StructuredBriefing = await res.json();
      onBriefingLoaded(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to pull briefing');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopyPrompt() {
    if (!briefing) return;
    const promptText = [
      `Role: ${role}`,
      `Next Priority Task: ${briefing.nextPriorityTask}`,
      briefing.deadEndsToAvoid.length > 0
        ? `Dead Ends to Avoid:\n- ${briefing.deadEndsToAvoid.join('\n- ')}`
        : '',
      briefing.verifiedDecisions.length > 0
        ? `Verified Decisions:\n- ${briefing.verifiedDecisions.join('\n- ')}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable
    }
  }

  function handleExportReport(format: 'md' | 'json') {
    if (!briefing) return;
    const content =
      format === 'json'
        ? JSON.stringify({ projectId, role, ...briefing }, null, 2)
        : [
            `# ShiftRelay Briefing — team_${projectId}`,
            `**Role:** ${role}`,
            `**Geniffy Memory:** ${briefing.geniffyActive ? 'ON' : 'OFF'}`,
            '',
            `## Prioritized Next Action`,
            briefing.nextPriorityTask,
            '',
            `## Dead Ends to Avoid`,
            ...(briefing.deadEndsToAvoid.length
              ? briefing.deadEndsToAvoid.map((d) => `- ${d}`)
              : ['- None']),
            '',
            `## Verified Decisions`,
            ...(briefing.verifiedDecisions.length
              ? briefing.verifiedDecisions.map((d) => `- ${d}`)
              : ['- None']),
            '',
            `## Raw <memory> Payload`,
            '```',
            briefing.rawMemoryUsed,
            '```',
          ].join('\n');

    const blob = new Blob([content], {
      type: format === 'json' ? 'application/json' : 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shiftrelay-${projectId}-briefing.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const deadEnds = briefing?.deadEndsToAvoid ?? [];
  const decisions = briefing?.verifiedDecisions ?? [];

  return (
    <section className="relative overflow-hidden pt-10 pb-14">
      {/* Central vertical light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[520px] central-beam opacity-80"
      />

      {/* Hero Header */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-5">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-[#D9A074]/30 rounded-full px-3.5 py-1 text-xs text-amber-200 shadow-[0_0_20px_rgba(217,160,116,0.15)]">
          <span>✦ Persistent Sprint &amp; Handover Memory</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.1]">
          ShiftRelay
          <br />
          Never Repeat Broken Code Across Shifts
        </h1>

        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          When Agent A finishes a late-night sprint, Agent B inherits dead-end warnings,
          verified decisions, and priority tasks—even with zero prior chat history.
        </p>

        {/* 1. Incoming Shift Query Bar */}
        <form
          onSubmit={handlePullBriefing}
          className="max-w-3xl mx-auto pt-3 glass-card bronze-glow-border p-5 text-left space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#D9A074]">
              02 // START FRESH SHIFT &amp; PULL BRIEFING
            </span>
            <span className="font-mono text-[11px] text-zinc-400">
              {role} • team_{projectId}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <input
              id="incoming-task-cue"
              type="text"
              value={currentTaskCue}
              onChange={(e) => setCurrentTaskCue(e.target.value)}
              placeholder="Incoming Goal (e.g., Connect frontend dashboard to /api/briefing)"
              className="flex-1 rounded-xl bg-[#050507]/85 border border-white/[0.08] focus:border-[#D9A074]/50 focus:outline-none px-4 py-2.5 font-mono text-xs text-zinc-100 placeholder:text-zinc-500"
            />

            <button
              type="submit"
              disabled={isLoading || !currentTaskCue.trim()}
              className="inline-flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white disabled:opacity-40 text-zinc-950 font-medium rounded-xl px-5 py-2.5 text-xs transition-colors duration-150 cursor-pointer shrink-0"
            >
              {isLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>⚡ Start Shift &amp; Pull Briefing</span>
            </button>
          </div>

          {/* Quick-select prompt chips */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="font-mono text-[11px] text-zinc-500">Quick-select:</span>
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setCurrentTaskCue(item.cue)}
                className="font-mono text-[11px] rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 px-3 py-1 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </form>

        {error && <p className="font-mono text-xs text-rose-400 pt-1">{error}</p>}
      </div>

      {/* 2. The 3-Column Glass Kanban Board (Floating over the Warm Horizon) */}
      <div className="relative mt-12 pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[140%] h-[420px] horizon-arc"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 animate-pulse">
              {[0, 1, 2].map((col) => (
                <div key={col} className="glass-card p-5 space-y-3 h-56">
                  <div className="h-4 w-44 bg-zinc-800 rounded" />
                  <div className="h-20 bg-zinc-900/80 rounded-xl" />
                  <div className="h-12 bg-zinc-900/50 rounded-xl" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              {/* Column 1 (Rose Edge): DEAD ENDS TO AVOID */}
              <div className="glass-card border-rose-500/30 p-5 flex flex-col space-y-4">
                <div className="space-y-2 pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-300">
                      DEAD ENDS TO AVOID (Do Not Repeat)
                    </h3>
                  </div>
                  <span className="inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300">
                    CRITICAL BLOCKERS • {deadEnds.length} RECORDED
                  </span>
                </div>

                <div className="space-y-2.5 flex-1">
                  {briefing ? (
                    deadEnds.length > 0 ? (
                      deadEnds.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-rose-950/20 border border-rose-500/30 p-3.5 space-y-1.5"
                        >
                          <span className="inline-block font-mono text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                            BLOCKED DEAD END
                          </span>
                          <p className="text-xs text-rose-100 leading-relaxed">{item}</p>
                        </div>
                      ))
                    ) : !briefing.geniffyActive ? (
                      <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 text-xs text-amber-200 leading-relaxed">
                        ⚠️ NO PRIOR MEMORY FOUND: Agent risks repeating the Edge runtime crash!
                      </div>
                    ) : (
                      <p className="font-mono text-xs text-zinc-500">
                        No dead ends recorded for this cue.
                      </p>
                    )
                  ) : (
                    <p className="text-xs text-zinc-500">
                      Pull a briefing to surface blocked paths and dead ends.
                    </p>
                  )}
                </div>
              </div>

              {/* Column 2 (Emerald Edge): VERIFIED DECISIONS & CONSTRAINTS */}
              <div className="glass-card border-emerald-500/30 p-5 flex flex-col space-y-4">
                <div className="space-y-2 pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      VERIFIED DECISIONS &amp; CONSTRAINTS
                    </h3>
                  </div>
                  <span className="inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                    VERIFIED • ARCHITECTURAL TRUTH
                  </span>
                </div>

                <div className="space-y-2.5 flex-1">
                  {briefing ? (
                    decisions.length > 0 ? (
                      decisions.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-emerald-950/20 border border-emerald-500/30 p-3.5 space-y-1.5"
                        >
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                            <Check className="h-2.5 w-2.5" />
                            APPROVED PATTERN
                          </span>
                          <p className="text-xs text-emerald-100 leading-relaxed">{item}</p>
                        </div>
                      ))
                    ) : (
                      <p className="font-mono text-xs text-zinc-500">
                        No verified decisions surfaced.
                      </p>
                    )
                  ) : (
                    <p className="text-xs text-zinc-500">
                      Pull a briefing to view locked architectural decisions.
                    </p>
                  )}
                </div>
              </div>

              {/* Column 3 (Indigo/Amber Highlight): PRIORITIZED NEXT ACTION */}
              <div className="glass-card border-[#D9A074]/35 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2 pb-3 border-b border-white/[0.08]">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-200">
                      PRIORITIZED NEXT ACTION
                    </h3>
                    <span className="inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-[#D9A074]/30 text-amber-200">
                      NEXT SHIFT MISSION • READY
                    </span>
                  </div>

                  {briefing ? (
                    <div className="rounded-xl bg-white/[0.04] border border-white/[0.1] p-4">
                      <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                        {briefing.nextPriorityTask}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-500">
                      {role} • Zero local history — pull briefing to generate next action.
                    </p>
                  )}
                </div>

                {briefing && (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-medium px-4 py-2.5 text-xs transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>📋 Copy Context-Aware Prompt for AI Coding Agent</span>
                        </>
                      )}
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleExportReport('md')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 font-mono text-[11px] py-2 transition-colors cursor-pointer"
                      >
                        <Download className="h-3 w-3" />
                        <span>Export .md</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportReport('json')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 font-mono text-[11px] py-2 transition-colors cursor-pointer"
                      >
                        <Download className="h-3 w-3" />
                        <span>Export .json</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. Trace Provenance Accordion */}
          {briefing && (
            <div className="glass-card overflow-hidden">
              <button
                type="button"
                onClick={() => setRawOpen((prev) => !prev)}
                className="w-full px-5 py-3 flex items-center justify-between font-mono text-xs text-zinc-300 hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-[#D9A074]" />
                  <span>inspect raw &lt;memory&gt; payload (Geniffy recall() output)</span>
                </span>
                {rawOpen ? (
                  <ChevronDown className="h-4 w-4 text-zinc-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-zinc-500" />
                )}
              </button>

              {rawOpen && (
                <div className="border-t border-white/[0.08] bg-[#050507]/90 p-5 overflow-x-auto">
                  <pre className="font-mono text-xs text-zinc-300 whitespace-pre-wrap break-words leading-relaxed">
                    {briefing.rawMemoryUsed}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
