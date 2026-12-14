'use client';

import React from 'react';
import Link from 'next/link';
import { Brain, AlertTriangle, Pencil, ArrowLeft } from 'lucide-react';
import type { AgentRole } from '@/types/shift';

interface HeaderBarProps {
  projectId: string;
  onProjectIdChange: (id: string) => void;
  role: AgentRole;
  onRoleChange: (role: AgentRole) => void;
  geniffyEnabled: boolean;
  onToggleGeniffy: (enabled: boolean) => void;
  onOpenInspector: () => void;
}

const SAVED_SPACES = ['buildathon', 'hackathon', 'sprint-alpha'];
const ROLE_OPTIONS: { value: AgentRole; label: string }[] = [
  { value: 'Agent A (Backend)', label: '⚡ Agent A • Backend' },
  { value: 'Agent B (Frontend)', label: '🎨 Agent B • Frontend' },
  { value: 'Teammate C (Pitch/Ops)', label: '📣 Teammate C • Pitch/Ops' },
];

export default function HeaderBar({
  projectId,
  onProjectIdChange,
  role,
  onRoleChange,
  geniffyEnabled,
  onToggleGeniffy,
  onOpenInspector,
}: HeaderBarProps) {
  return (
    <header className="h-[72px] sticky top-0 z-50 bg-[#050507]/60 backdrop-blur-md border-b border-white/[0.04] px-6 flex items-center justify-between gap-4">
      {/* Left: Logo & Scope */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="h-8 w-8 rounded-lg bg-white/[0.05] border border-white/[0.1] flex items-center justify-center">
          <div className="h-3 w-3 rounded-xs bg-white rotate-45" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold tracking-tight text-white">
              ShiftRelay
            </span>
            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>Back to Overview</span>
            </Link>
            <label
              htmlFor="project-id"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-300 bg-white/[0.04] border border-white/[0.08] rounded-full px-2.5 py-0.5 cursor-text"
            >
              <span className="text-zinc-500">team_</span>
              <input
                id="project-id"
                type="text"
                value={projectId}
                onChange={(e) => onProjectIdChange(e.target.value.trim() || 'buildathon')}
                className="w-20 bg-transparent text-zinc-100 focus:outline-none"
                placeholder="buildathon"
              />
              <Pencil className="h-2.5 w-2.5 text-zinc-500" />
            </label>
            <select
              aria-label="Quick-switch project space"
              value={SAVED_SPACES.includes(projectId) ? projectId : ''}
              onChange={(e) => {
                if (e.target.value) onProjectIdChange(e.target.value);
              }}
              className="hidden sm:inline-block font-mono text-[10px] bg-white/[0.04] border border-white/[0.08] rounded-full px-2 py-0.5 text-zinc-400 focus:outline-none cursor-pointer"
            >
              <option value="" disabled className="bg-zinc-950">
                Spaces
              </option>
              {SAVED_SPACES.map((s) => (
                <option key={s} value={s} className="bg-zinc-950 text-zinc-200">
                  team_{s}
                </option>
              ))}
            </select>
          </div>
          <p className="text-[11px] text-zinc-500 hidden sm:block">
            Persistent Multi-Agent Handover Board
          </p>
        </div>
      </div>

      {/* Center: Principal Switcher */}
      <div className="hidden lg:flex flex-col items-center gap-0.5">
        <div className="bg-white/[0.03] border border-white/[0.06] p-1 rounded-full flex gap-1 items-center">
          {ROLE_OPTIONS.map((opt) => {
            const active = role === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onRoleChange(opt.value)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-white/[0.12] text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <span className="text-[10px] text-zinc-500">
          Incoming Agent (Starts with 0 local chat history)
        </span>
      </div>

      {/* Right: Action Cluster */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => onToggleGeniffy(!geniffyEnabled)}
          title={
            geniffyEnabled
              ? 'Recalls past dead-ends & decisions'
              : 'Blank slate: Risks repeating bugs!'
          }
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-mono font-medium border transition-colors duration-150 cursor-pointer ${
            geniffyEnabled
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
          }`}
        >
          {geniffyEnabled ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Geniffy Memory: ON</span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
              <span>Geniffy Memory: OFF</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenInspector}
          className="inline-flex items-center gap-1.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-zinc-200 px-3.5 py-1.5 rounded-full transition-colors duration-150 cursor-pointer"
        >
          <Brain className="h-3.5 w-3.5 text-zinc-300" />
          <span>Memory Explorer</span>
        </button>
      </div>
    </header>
  );
}
