'use client';

import React, { useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import type { AgentRole } from '@/types/shift';
import { apiUrl } from '@/lib/api';

type HandoverTag = 'Blocker' | 'Decision' | 'Next Step';

interface ShiftLoggerProps {
  projectId: string;
  role: AgentRole;
  onHandoverSaved?: (entry: { role: AgentRole; note: string; time: string }) => void;
}

const TAG_OPTIONS: { tag: HandoverTag; activeClass: string }[] = [
  { tag: 'Blocker', activeClass: 'bg-rose-500/20 border-rose-500/40 text-rose-300' },
  { tag: 'Decision', activeClass: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' },
  { tag: 'Next Step', activeClass: 'bg-amber-500/20 border-[#D9A074]/40 text-amber-200' },
];

const DEMO_SCENARIOS = [
  {
    title: 'Preset 1: Agent A (Backend Dead-End)',
    text: 'Decision: Keep Geniffy strictly in src/lib/memory.ts. Dead end: Tried Edge runtime on /api/briefing—throws missing Node fs error; stick to default Node runtime.',
  },
  {
    title: 'Preset 2: Agent A (API Ready)',
    text: 'Done: /api/briefing verified on Node runtime returning nextPriorityTask, deadEndsToAvoid, verifiedDecisions. Next: Wire frontend Kanban board to POST /api/briefing.',
  },
  {
    title: 'Preset 3: Agent B (Frontend Complete)',
    text: 'Done: Frontend wired to /api/briefing with Geniffy ON/OFF toggle verified. Next: Teammate C prepare pitch & demo.',
  },
];

export default function ShiftLogger({
  projectId,
  role,
  onHandoverSaved,
}: ShiftLoggerProps) {
  const [note, setNote] = useState('');
  const [selectedTag, setSelectedTag] = useState<HandoverTag | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!note.trim()) return;

    setIsSubmitting(true);
    setError(null);
    setConfirmation(null);

    const taggedNote = selectedTag ? `[${selectedTag}] ${note.trim()}` : note.trim();

    try {
      const res = await fetch(apiUrl('/api/handover'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, role, note: taggedNote }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed to commit trace (${res.status})`);
      }

      const time = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setNote('');
      setSelectedTag(null);
      setConfirmation(
        `✓ Memory committed to space: team_${projectId} via Geniffy.remember()`
      );
      onHandoverSaved?.({ role, note: taggedNote, time });

      setTimeout(() => {
        setConfirmation(null);
      }, 4500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to commit trace');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="handover-ledger" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="glass-card bronze-glow-border p-6 space-y-5">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#D9A074]">
              01 // LOG HANDOVER FROM COMPLETED SHIFT
            </h2>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
              Logging outcome as {role}
            </span>
          </div>
        </div>

        {/* Demo Quick-Inject Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-zinc-500 flex items-center gap-1 mr-1">
            <Sparkles className="h-3 w-3 text-[#D9A074]" />
            Quick-Inject:
          </span>
          {DEMO_SCENARIOS.map((scenario) => (
            <button
              key={scenario.title}
              type="button"
              onClick={() => setNote(scenario.text)}
              className="font-mono text-[11px] rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-[#D9A074]/40 text-zinc-300 px-3 py-1 transition-colors duration-150 cursor-pointer"
            >
              {scenario.title}
            </button>
          ))}
        </div>

        {/* Custom Handover Tags */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-zinc-500 mr-1">Tag:</span>
          {TAG_OPTIONS.map(({ tag, activeClass }) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(active ? null : tag)}
                className={`font-mono text-[11px] rounded-full px-2.5 py-0.5 border transition-colors cursor-pointer ${
                  active
                    ? activeClass
                    : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Input + Action */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Record factual shift outcomes: what shipped, which library/endpoint failed (dead ends), and what the next shift should do..."
            className="w-full rounded-xl bg-[#050507]/85 border border-white/[0.08] focus:border-[#D9A074]/50 focus:outline-none p-4 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 resize-y"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              {confirmation && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {confirmation}
                </span>
              )}
              {error && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {error}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !note.trim()}
              className="inline-flex items-center gap-2 bg-zinc-100 hover:bg-white disabled:opacity-40 text-zinc-950 font-medium rounded-full px-5 py-2.5 text-xs transition-colors duration-150 cursor-pointer"
            >
              {isSubmitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>Commit Shift Note to Memory →</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
