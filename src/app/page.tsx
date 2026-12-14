import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 flex flex-col">
      {/* Top Floating Pill Navbar */}
      <header className="sticky top-0 z-50 bg-[#050507]/70 backdrop-blur-xl border-b border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-white/[0.05] border border-white/[0.1] flex items-center justify-center">
              <div className="h-3 w-3 rounded-xs bg-white rotate-45" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">
              ShiftRelay
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] backdrop-blur-md rounded-full px-2 py-1 text-xs text-zinc-400">
            <a href="#problem" className="px-3 py-1.5 rounded-full hover:text-white transition-colors">
              Problem
            </a>
            <a href="#how-it-works" className="px-3 py-1.5 rounded-full hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#use-cases" className="px-3 py-1.5 rounded-full hover:text-white transition-colors">
              Use Cases
            </a>
            <a href="#demo-script" className="px-3 py-1.5 rounded-full hover:text-white transition-colors">
              Demo Script
            </a>
          </nav>

          <Link
            href="/console"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.12] hover:bg-white/[0.18] border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors"
          >
            <span>Launch Shift Console</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Section 1 — Planetary Horizon Hero & Preview Stage */}
        <section className="relative overflow-hidden pt-10 pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[540px] central-beam opacity-90"
          />

          {/* Floating Corner Telemetry Chips */}
          <div className="hidden lg:flex items-center justify-between max-w-6xl mx-auto px-6 mb-8 pointer-events-none select-none">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-zinc-300 bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-full px-3 py-1">
                ⚡ Agent A (Backend) • Sprint Synced
              </span>
              <span className="font-mono text-[11px] text-rose-300 bg-rose-500/10 border border-rose-500/20 backdrop-blur-md rounded-full px-3 py-1">
                🛑 Edge Runtime • Blocked
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-zinc-300 bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-full px-3 py-1">
                🧠 team_buildathon • Shared Space
              </span>
              <span className="font-mono text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md rounded-full px-3 py-1">
                ✅ Node Runtime • Verified
              </span>
            </div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-5">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-[#D9A074]/30 rounded-full px-3.5 py-1 text-xs text-amber-200 shadow-[0_0_20px_rgba(217,160,116,0.15)]">
              <span>✦ Built for PS-06 • Path 2 Multi-Agent &amp; Team Memory</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.1]">
              ShiftRelay
              <br />
              Zero-Loss Handovers Across Every Shift
            </h1>

            <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              When one teammate wraps a 2 AM sprint—or you switch from Cursor to
              Antigravity—critical context vanishes in chat logs. ShiftRelay gives your
              squad a persistent memory ledger that blocks dead-end retries and briefs
              the next shift automatically.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/console"
                className="inline-flex items-center gap-2 bg-zinc-100 hover:bg-white text-zinc-950 rounded-full px-6 py-2.5 text-xs font-medium transition-colors"
              >
                <span>Open Live Shift Console</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/console?role=Agent%20B%20(Frontend)"
                className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 rounded-full px-6 py-2.5 text-xs transition-colors"
              >
                <span>Jump in as Agent B (Frontend)</span>
              </Link>
            </div>
          </div>

          {/* 3-Card Tilted Horizon Preview Stage */}
          <div className="relative mt-14 pt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[140%] h-[380px] horizon-arc"
            />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-3 lg:-rotate-2 glass-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-rose-300">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    Dead Ends Blocked
                  </span>
                  <span className="font-mono text-[10px] text-rose-300">-100% Retry</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Edge runtime on <code className="font-mono">/api/briefing</code> crashes on missing <code className="font-mono">fs</code>.
                </p>
              </div>

              <div className="lg:col-span-6 glass-card border-white/[0.14] p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-200">
                    Next Shift Action Plan
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                    Geniffy ON
                  </span>
                </div>
                <p className="text-base font-medium text-white leading-relaxed">
                  Wire frontend Kanban board to <code className="font-mono text-[#D9A074]">POST /api/briefing</code>
                </p>
              </div>

              <div className="lg:col-span-3 lg:rotate-2 glass-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Verified Decisions
                  </span>
                  <span className="font-mono text-[10px] text-emerald-300">+Locked</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Isolate Geniffy SDK strictly in <code className="font-mono">src/lib/memory.ts</code>.
                </p>
              </div>
            </div>
          </div>

          {/* Ecosystem Strip */}
          <div className="max-w-6xl mx-auto px-6 mt-14 pt-8 border-t border-white/[0.06] text-center">
            <p className="font-mono text-xs text-zinc-500">
              Powered by Geniffy SDK • Gemini 3.5 Flash Lite • Next.js App Router • TypeScript • Antigravity MCP
            </p>
          </div>
        </section>

        {/* Section 2 — The Problem vs. ShiftRelay */}
        <section id="problem" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
          <div className="text-center space-y-3">
            <span className="inline-block bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1 text-xs text-zinc-300">
              ✦ Why Chat Logs Fail Asynchronous Teams
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Context Amnesia vs. Persistent Team Memory
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card border-rose-500/30 p-6 space-y-3">
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300">
                WITHOUT SHIFTRELAY (GENIFFY OFF)
              </span>
              <h3 className="text-lg font-semibold text-white">
                Context Amnesia &amp; Repeated Bugs
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                A fresh coding agent or morning teammate has zero memory of last night&apos;s
                failed library attempts, rate limits, or broken branches—burning hours
                hitting the exact same crash.
              </p>
            </div>

            <div className="glass-card border-emerald-500/30 p-6 space-y-3">
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                WITH SHIFTRELAY (GENIFFY ON)
              </span>
              <h3 className="text-lg font-semibold text-white">
                Persistent Project Space (<code className="font-mono">team_&lt;id&gt;</code>)
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Every <code className="font-mono">remember()</code> note is indexed into a
                shared project space, and <code className="font-mono">recall()</code> injects{' '}
                <code className="font-mono">&lt;memory&gt;</code> constraints into Gemini before
                the next agent writes a single line of code.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 — 4-Step Pipeline */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
          <div className="text-center space-y-3">
            <span className="inline-block bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1 text-xs text-zinc-300">
              ✦ How ShiftRelay Works Under the Hood
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              4-Step Persistent Handover Pipeline
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: '01 // COMMIT TRACE',
                fn: 'remember()',
                desc: 'Agent A logs shipped endpoints, architectural locks, and dead-end warnings at shift end.',
              },
              {
                step: '02 // FRESH HANDOFF',
                fn: 'Zero Local State',
                desc: 'Agent B opens a fresh browser window or switches AI tools with an empty context window.',
              },
              {
                step: '03 // INJECT BRIEFING',
                fn: 'recall() + <memory>',
                desc: 'ShiftRelay pulls relevant team memories and synthesizes a 3-column action board via Gemini.',
              },
              {
                step: '04 // AUDIT & GOVERN',
                fn: 'context() / correct()',
                desc: 'Teammates inspect the raw memory timeline, supersede outdated rules, or reset spaces cleanly.',
              },
            ].map((item) => (
              <div key={item.step} className="glass-card bronze-glow-border p-5 space-y-3">
                <div className="font-mono text-[11px] text-[#D9A074]">{item.step}</div>
                <div className="inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-zinc-200">
                  {item.fn}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4 — Use Cases */}
        <section id="use-cases" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
          <div className="text-center space-y-3">
            <span className="inline-block bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1 text-xs text-zinc-300">
              ✦ Built for Real Student &amp; Builder Squads
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Where ShiftRelay Eliminates Rework
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="glass-card bronze-glow-border p-6 space-y-2.5">
              <h3 className="text-sm font-semibold text-white">
                3-Person Hackathon Squads
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Seamless Backend-to-Frontend handovers across overnight sprints without
                40-message Discord catch-ups.
              </p>
            </div>
            <div className="glass-card bronze-glow-border p-6 space-y-2.5">
              <h3 className="text-sm font-semibold text-white">
                Multi-IDE &amp; AI Agent Switching
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Switch between Antigravity, Cursor, and Claude Code without re-explaining
                your repo&apos;s runtime rules.
              </p>
            </div>
            <div className="glass-card bronze-glow-border p-6 space-y-2.5">
              <h3 className="text-sm font-semibold text-white">
                College Tech &amp; Sports Committees
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Track sponsor approvals, venue permissions, and vendor blockers across
                student coordinators without dropped balls.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5 — 3-Minute Demo Walkthrough & Bottom CTA */}
        <section id="demo-script" className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="glass-card bronze-glow-border p-8 space-y-6 text-center">
            <span className="inline-block bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1 text-xs text-zinc-300">
              ✦ 3-Minute Live Demo Walkthrough
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Test the Full Handover Loop Live
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
              {[
                '1. Log Backend Dead-End as Agent A',
                '2. Switch to Agent B in Fresh Window',
                '3. Toggle Geniffy OFF vs ON',
                '4. Inspect & Correct in Memory Explorer',
              ].map((step) => (
                <div
                  key={step}
                  className="rounded-xl bg-[#050507]/80 border border-white/[0.08] p-3.5 font-mono text-xs text-zinc-300"
                >
                  {step}
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/console"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs px-6 py-3 transition-colors"
              >
                <span>Launch Shift Console Now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
