'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { X, RefreshCw, Loader2, Copy, Check, Download, Search } from 'lucide-react';
import { apiUrl } from '@/lib/api';

interface MemoryInspectorProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  onSpaceReset: () => void;
}

const CORRECTION_CHIPS = [
  {
    label: 'Resolve Edge runtime blocker',
    text: 'Update: Edge runtime issue resolved via Node runtime lock; /api/briefing is stable.',
  },
  {
    label: 'Mark API integration complete',
    text: 'Update: Frontend dashboard is fully wired to POST /api/briefing and verified.',
  },
];

function classifyEntry(text: string): {
  label: 'DEAD END' | 'VERIFIED' | 'NOTE';
  dotClass: string;
  badgeClass: string;
} {
  const lower = text.toLowerCase();
  if (lower.includes('dead end') || lower.includes('blocked') || lower.includes('error')) {
    return {
      label: 'DEAD END',
      dotClass: 'bg-rose-500',
      badgeClass: 'bg-rose-500/15 border-rose-500/30 text-rose-300',
    };
  }
  if (lower.includes('decision') || lower.includes('done') || lower.includes('verified')) {
    return {
      label: 'VERIFIED',
      dotClass: 'bg-emerald-400',
      badgeClass: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
    };
  }
  return {
    label: 'NOTE',
    dotClass: 'bg-[#D9A074]',
    badgeClass: 'bg-amber-500/15 border-[#D9A074]/30 text-amber-200',
  };
}

export default function MemoryInspector({
  isOpen,
  onClose,
  projectId,
  onSpaceReset,
}: MemoryInspectorProps) {
  const [contextText, setContextText] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [correction, setCorrection] = useState('');
  const [isCorrecting, setIsCorrecting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const fetchContext = useCallback(async () => {
    setIsLoading(true);
    setStatusMessage(null);
    setConfirmWipe(false);
    try {
      const res = await fetch(apiUrl(`/api/memory?projectId=${encodeURIComponent(projectId)}`));
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed to load memory (${res.status})`);
      }
      const data = await res.json();
      setContextText(
        typeof data.context === 'string'
          ? data.context
          : JSON.stringify(data.context ?? data, null, 2)
      );
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to fetch shared memory',
      });
    } finally {
      setIsLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    if (isOpen) {
      fetchContext();
    }
  }, [isOpen, fetchContext]);

  async function handleCorrect(e: React.FormEvent) {
    e.preventDefault();
    if (!correction.trim()) return;

    setIsCorrecting(true);
    setStatusMessage(null);
    try {
      const res = await fetch(apiUrl('/api/memory'), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, correction: correction.trim() }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed to correct memory (${res.status})`);
      }

      setCorrection('');
      await fetchContext();
      setStatusMessage({ type: 'success', text: '✓ Memory superseded & refreshed' });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to correct memory',
      });
    } finally {
      setIsCorrecting(false);
    }
  }

  async function handleForget() {
    if (!confirmWipe) {
      setConfirmWipe(true);
      setTimeout(() => setConfirmWipe(false), 4000);
      return;
    }

    setIsDeleting(true);
    setStatusMessage(null);
    try {
      const res = await fetch(apiUrl(`/api/memory?projectId=${encodeURIComponent(projectId)}`), {
        method: 'DELETE',
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed to wipe space (${res.status})`);
      }

      setContextText('');
      setConfirmWipe(false);
      onSpaceReset();
      setStatusMessage({
        type: 'success',
        text: `✓ Space team_${projectId} wiped`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to reset project space',
      });
    } finally {
      setIsDeleting(false);
    }
  }

  const isEmptyContext =
    !contextText.trim() ||
    contextText.toLowerCase().includes('there is nothing stored about this yet') ||
    contextText.trim() === 'No shared context found.';

  const allEntries = isEmptyContext
    ? []
    : contextText
        .split('\n')
        .map((line) => line.replace(/^[-*]\s*/, '').trim())
        .filter(Boolean);

  const filteredEntries = searchQuery.trim()
    ? allEntries.filter((entry) =>
        entry.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : allEntries;

  async function handleCopyContext() {
    if (allEntries.length === 0) return;
    try {
      await navigator.clipboard.writeText(allEntries.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable
    }
  }

  function handleDownloadMd() {
    const content = [
      `# ShiftRelay Handover Memory — team_${projectId}`,
      '',
      ...allEntries.map((entry) => `- ${entry}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shiftrelay-${projectId}-memory.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="bg-[#090A0D]/95 backdrop-blur-2xl border-l border-white/[0.08] w-full max-w-lg h-full flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <h2 className="text-sm font-semibold text-white truncate">
              Memory Explorer
            </h2>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-[#D9A074]/30 text-zinc-300">
              space: team_{projectId}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyContext}
              disabled={allEntries.length === 0}
              aria-label="Copy Context"
              title={copied ? 'Copied!' : 'Copy Context'}
              className="p-2 rounded-full border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 transition-colors cursor-pointer disabled:opacity-40"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadMd}
              disabled={allEntries.length === 0}
              aria-label="Download Markdown"
              title="Download .md"
              className="p-2 rounded-full border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 transition-colors cursor-pointer disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={fetchContext}
              disabled={isLoading}
              aria-label="Refresh Memory"
              className="p-2 rounded-full border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Memory Explorer"
              className="p-2 rounded-full border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {statusMessage && (
            <div
              className={`rounded-xl px-4 py-2.5 font-mono text-xs border ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          {/* Structured Timeline & Filter Search */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                SHARED MEMORY TIMELINE
              </h3>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                {allEntries.length} {allEntries.length === 1 ? 'Entry' : 'Entries'}
              </span>
            </div>

            {allEntries.length > 0 && (
              <div className="relative">
                <Search className="h-3.5 w-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by agent, dead-end, or keyword..."
                  className="w-full rounded-xl bg-[#050507]/85 border border-white/[0.08] focus:border-[#D9A074]/50 focus:outline-none pl-9 pr-3 py-2 font-mono text-xs text-zinc-100 placeholder:text-zinc-600"
                />
              </div>
            )}

            <div className="rounded-2xl border border-white/[0.08] bg-[#050507]/90 p-4 max-h-[280px] overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Querying team_{projectId}...</span>
                </div>
              ) : isEmptyContext ? (
                <div className="py-6 text-center space-y-1.5">
                  <p className="text-xs font-semibold text-zinc-200">
                    Project space is clean
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    No handovers logged in <span className="font-mono text-zinc-300">team_{projectId}</span> yet.
                    Log a note on the board or add one below to start tracking.
                  </p>
                </div>
              ) : filteredEntries.length > 0 ? (
                <div className="border-l border-white/[0.1] ml-1.5 pl-4 space-y-3">
                  {filteredEntries.map((entry, idx) => {
                    const meta = classifyEntry(entry);
                    return (
                      <div key={idx} className="relative space-y-1">
                        <span
                          className={`absolute -left-[21px] top-1.5 h-2 w-2 rounded-full ${meta.dotClass}`}
                        />
                        <span
                          className={`inline-block font-mono text-[9px] px-1.5 py-0.5 rounded border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <p className="font-mono text-xs text-zinc-300 leading-relaxed">
                          {entry}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="font-mono text-xs text-zinc-500">
                  No entries match &quot;{searchQuery}&quot;.
                </p>
              )}
            </div>
          </div>

          {/* Supersede / Correct Memory */}
          <form onSubmit={handleCorrect} className="glass-card p-5 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#D9A074]">
              Supersede / Correct Memory
            </h3>
            <input
              type="text"
              value={correction}
              onChange={(e) => setCorrection(e.target.value)}
              placeholder="e.g., Update: Edge runtime issue resolved; /api/briefing supports both."
              className="w-full rounded-xl bg-[#050507]/80 border border-white/[0.08] focus:border-[#D9A074]/50 focus:outline-none px-3.5 py-2.5 font-mono text-xs text-zinc-100 placeholder:text-zinc-600"
            />
            <div className="flex flex-wrap gap-2">
              {CORRECTION_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setCorrection(chip.text)}
                  className="font-mono text-[10px] rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 px-2.5 py-1 transition-colors cursor-pointer"
                >
                  + {chip.label}
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={isCorrecting || !correction.trim()}
              className="inline-flex items-center gap-2 bg-white/[0.12] hover:bg-white/[0.18] disabled:opacity-40 border border-white/20 text-white rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer"
            >
              {isCorrecting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>Apply Correction</span>
            </button>
          </form>
        </div>

        {/* Danger Zone */}
        <div className="p-6 border-t border-rose-500/30 bg-rose-950/10">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-rose-300">
                Reset Project Space (Wipe Shared Memory)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Clean slate <span className="font-mono text-zinc-200">team_{projectId}</span> for the next demo run.
              </p>
            </div>
            <button
              type="button"
              onClick={handleForget}
              disabled={isDeleting}
              className="inline-flex items-center gap-2 rounded-full border border-rose-500/40 bg-rose-500/15 hover:bg-rose-500/25 disabled:opacity-50 text-rose-200 font-mono text-xs px-4 py-2 transition-colors cursor-pointer shrink-0"
            >
              {isDeleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>
                {confirmWipe ? 'Click again to confirm wipe' : `Wipe team_${projectId}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
