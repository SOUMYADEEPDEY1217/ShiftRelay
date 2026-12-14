# ShiftRelay

**Persistent Multi-Agent & Team Handover Ledger**

## The Problem
When multiple AI agents or human teammates work across shifts on the same project, local chat history resets on every handoff. Incoming agents repeat dead ends, contradict prior architectural decisions, and waste time rediscovering project state.

## Architecture: Path 2 Multi-Agent Shared Memory
ShiftRelay isolates all shared team memory inside `src/lib/memory.ts` using the **Geniffy** Node SDK (`team_<projectId>` spaces):
- **Role-Isolated UI**: Switching between `Agent A (Backend)`, `Agent B (Frontend)`, and `Teammate C (Pitch/Ops)` immediately clears local UI briefing state to simulate a fresh shift with zero local chat history.
- **Geniffy Shared Space (`team_<projectId>`)**:
  - `remember()` logs factual shift outcomes, architectural decisions, and dead ends.
  - `recall()` pulls a cue-scoped `<memory>` briefing for the incoming shift.
  - `getRawContext()` & `correctMemory()` power the **Memory Inspector** drawer for live inspection and factual overrides.
  - `forget()` wipes `team_<projectId>` for clean demo resets.
- **Geniffy ON / OFF Toggle**: Lets judges compare a cold-start shift (no shared memory) against a Geniffy-assisted shift.

## 3-Minute Judge Demo Script
1. **Log Shift 1 (`Agent A (Backend)`)**:
   - Click the **"Dead End: Edge Runtime"** quick-fill chip in `ShiftLogger` and click **Log Handover Note**.
   - Click **"Done: /api/briefing"** and log it.
2. **Switch Role (`Agent B (Frontend)`)**:
   - Switch the header role dropdown to **Agent B (Frontend)** — notice the board clears to simulate a fresh agent with zero local history.
3. **Compare Geniffy OFF vs. ON**:
   - Toggle **Geniffy Memory: OFF**, click **Start Shift & Pull Briefing** — the agent has no awareness of the Edge runtime dead end.
   - Toggle **Geniffy Memory: ON**, click **Start Shift & Pull Briefing** — the 3-column board immediately surfaces the Edge runtime blocker in **Active Blockers & Dead Ends**, the `src/lib/memory.ts` rule in **Verified Decisions**, and the next task in **Next Shift Action Plan**.
   - Expand **Raw Recalled `<memory>` Payload** to inspect the exact Geniffy injection.
4. **Inspect, Correct & Reset**:
   - Open **What do you remember?** to view live shared context, apply a factual correction, or click **Forget / Reset Project Space** to wipe `team_buildathon` for the next run.
