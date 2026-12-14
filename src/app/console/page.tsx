'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import HeaderBar from '@/components/HeaderBar';
import ShiftLogger from '@/components/ShiftLogger';
import BriefingBoard from '@/components/BriefingBoard';
import MemoryInspector from '@/components/MemoryInspector';
import type { AgentRole, StructuredBriefing } from '@/types/shift';

const VALID_ROLES: AgentRole[] = [
  'Agent A (Backend)',
  'Agent B (Frontend)',
  'Teammate C (Pitch/Ops)',
];

function ConsoleContent() {
  const searchParams = useSearchParams();
  const roleParam = searchParams.get('role') as AgentRole | null;
  const spaceParam = searchParams.get('space')?.trim();

  const initialRole: AgentRole =
    roleParam && VALID_ROLES.includes(roleParam) ? roleParam : 'Agent A (Backend)';
  const initialSpace = spaceParam || 'buildathon';

  const [projectId, setProjectId] = useState(initialSpace);
  const [role, setRole] = useState<AgentRole>(initialRole);
  const [geniffyEnabled, setGeniffyEnabled] = useState(true);
  const [briefing, setBriefing] = useState<StructuredBriefing | null>(null);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [auditLog, setAuditLog] = useState<
    { role: AgentRole; note: string; time: string }[]
  >([]);

  function handleRoleChange(newRole: AgentRole) {
    setRole(newRole);
    setBriefing(null);
  }

  function handleProjectIdChange(newProjectId: string) {
    setProjectId(newProjectId);
    setBriefing(null);
  }

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 flex flex-col">
      <HeaderBar
        projectId={projectId}
        onProjectIdChange={handleProjectIdChange}
        role={role}
        onRoleChange={handleRoleChange}
        geniffyEnabled={geniffyEnabled}
        onToggleGeniffy={(enabled) => setGeniffyEnabled(enabled)}
        onOpenInspector={() => setIsInspectorOpen(true)}
      />

      <main className="flex-1">
        <ShiftLogger
          projectId={projectId}
          role={role}
          onHandoverSaved={(entry) => setAuditLog((prev) => [entry, ...prev])}
        />

        <BriefingBoard
          projectId={projectId}
          role={role}
          geniffyEnabled={geniffyEnabled}
          briefing={briefing}
          onBriefingLoaded={setBriefing}
        />

        {auditLog.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
            <div className="glass-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Shift History &amp; Audit Log (Current Session)
                </h3>
                <span className="font-mono text-[10px] text-zinc-500">
                  {auditLog.length} {auditLog.length === 1 ? 'commit' : 'commits'}
                </span>
              </div>
              <div className="space-y-2">
                {auditLog.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#050507]/80 border border-white/[0.06] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[#D9A074] shrink-0">{item.role}</span>
                      <span className="text-zinc-300 truncate">{item.note}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 shrink-0">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <MemoryInspector
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        projectId={projectId}
        onSpaceReset={() => setBriefing(null)}
      />
    </div>
  );
}

export default function ConsolePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050507]" />}>
      <ConsoleContent />
    </Suspense>
  );
}
