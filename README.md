<p align="center">
  <img src="https://www.buildathon.studio1hq.com/brand-kit/readme-banner.jpg" alt="Buildathon 2026 by Studio1" width="100%" />
</p>

<h1 align="center">ShiftRelay</h1>

<p align="center">Zero-loss persistent handover memory for multi-agent coding shifts and asynchronous engineering teams.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Buildathon-2026-2f8cff?style=flat-square" alt="Buildathon 2026" />
  <img src="https://img.shields.io/badge/Problem%20statement-PS--06-f26a1b?style=flat-square" alt="Problem statement" />
  <img src="https://img.shields.io/badge/Memory-Geniffy-17b26a?style=flat-square" alt="Built with Geniffy" />
</p>

<p align="center">
  <a href="#demo">Demo</a> ·
  <a href="#the-problem">Problem</a> ·
  <a href="#how-geniffy-is-used">Geniffy</a> ·
  <a href="#run-it-locally">Run it</a> ·
  <a href="#team">Team</a>
</p>

---

## Demo

| | |
| --- | --- |
| Video (3 minutes) | [YouTube Demo](https://youtu.be/hXfqDalnHkM) · [docs/ShiftRelay_Real_Screen_Demo.mp4](docs/ShiftRelay_Real_Screen_Demo.mp4) |
| Live app | [shiftrelay-five.vercel.app](https://shiftrelay-five.vercel.app/) (Frontend) · [shiftrelay-r98r.onrender.com](https://shiftrelay-r98r.onrender.com) (Backend) |
| Slides (PDF) | [docs/slides.pdf](docs/slides.pdf) |
| Problem statement | PS-06 · Open Innovation (Any domain) ([all statements](https://www.buildathon.studio1hq.com/problem-statements)) |

## The problem

When an AI coding agent or human teammate finishes a late-night sprint—or switches between tools like Cursor and Antigravity—local chat history resets to zero. Incoming agents waste hours rediscovering failed libraries, broken runtimes, and architectural constraints that were already solved in an earlier shift.

## What we built

**ShiftRelay** is a persistent multi-agent and team handover ledger built on Next.js 15, Geniffy, and Gemini.
- **Log Execution Traces:** Record shipped endpoints, dead ends to avoid, and locked architectural decisions tagged by role (`Agent A (Backend)`, `Agent B (Frontend)`, `Teammate C (Pitch/Ops)`).
- **Pull Structured Shift Briefings:** A fresh agent with zero local chat history pulls a 3-column Kanban briefing (**Dead Ends to Avoid**, **Verified Decisions**, **Prioritized Next Action**) synthesized from shared Geniffy memory.
- **Inspect, Correct & Wipe:** Audit the raw `<memory>` payload, supersede outdated rules via `memories.correct()`, or wipe `team_<projectId>` in one click.

## How Geniffy is used

| Step | What happens | Code |
| --- | --- | --- |
| Save | Stores factual shift outcomes, dead ends, and decisions into `team_<projectId>` via `remember()` | [src/lib/memory.ts](src/lib/memory.ts) · [src/app/api/handover/route.ts](src/app/api/handover/route.ts) |
| Return | Switching roles (`Agent A` → `Agent B`) clears local UI state to simulate a fresh zero-history session | [src/app/console/page.tsx](src/app/console/page.tsx) |
| Retrieve | Pulls cue-scoped team memory via `recall()` (`space.briefing()`) and `getRawContext()` (`space.context()`) | [src/app/api/briefing/route.ts](src/app/api/briefing/route.ts) · [src/app/api/memory/route.ts](src/app/api/memory/route.ts) |
| Continue | Gemini structures `<memory>` into actionable dead-end blocks, verified rules, and next-shift prompts; `correct()` & `forgetSpace()` govern live state | [src/components/BriefingBoard.tsx](src/components/BriefingBoard.tsx) · [src/components/MemoryInspector.tsx](src/components/MemoryInspector.tsx) |

- **Spaces:** One shared project space per team (`team_<projectId>`, defaulting to `team_buildathon`).
- **Data:** Test/consented sprint notes only; server-isolated keys; one-click **Wipe Space** (`forgetSpace()`) supported.

## Impact

- **100% Dead-End Prevention:** Surfaces blocked runtimes and failed approaches before an incoming agent repeats them.
- **Zero-History Onboarding:** Eliminates 40-message catch-up threads when handing off between Backend, Frontend, and Pitch/Ops roles.

## How it works

```mermaid
flowchart LR
  UI["Vercel Frontend<br/>(Next.js App Router)"] -->|POST /api/handover| API["Render Backend<br/>(Node.js API Routes)"]
  UI -->|POST /api/briefing| API
  UI -->|GET / PATCH / DELETE /api/memory| API
  API -->|"remember() / recall() / context() / correct() / forgetSpace()"| Geniffy[("Geniffy Memory<br/>team_&lt;projectId&gt;")]
  API -->|"&lt;memory&gt; + task cue"| Gemini["Gemini 3.5 Flash Lite<br/>(Structured JSON)"]
  Gemini -->|"{ deadEndsToAvoid, verifiedDecisions, nextPriorityTask }"| UI
```

1. **Frontend (`src/app/page.tsx`, `src/app/console/page.tsx`)** provides the landing overview and the interactive Shift Handover Console.
2. **Backend API Routes (`src/app/api/*`)** run strictly on the `nodejs` runtime, keeping `GENIFFY_API_KEY` and `GEMINI_API_KEY` off the client.
3. **Geniffy (`src/lib/memory.ts`)** persists and recalls shared team context, while **Gemini (`gemini-3.5-flash-lite`)** structures the recalled `<memory>` payload into a 3-column handover board.

## Project structure

```
.
├── README.md            # this file
├── .env.example         # every key the app needs, no values
├── .gitignore           # includes .env*
└── src/
    ├── lib/
    │   └── memory.ts    # the only code that talks to Geniffy
    ├── app/
    │   ├── page.tsx     # product landing page
    │   ├── console/     # interactive ShiftRelay console
    │   └── api/         # Node.js API routes (handover, briefing, memory)
    ├── components/      # HeaderBar, ShiftLogger, BriefingBoard, MemoryInspector, ui/
    └── types/           # shared TypeScript interfaces
```

## Run it locally

```bash
git clone https://github.com/SOUMYADEEPDEY1217/ShiftRelay.git
cd ShiftRelay
cp .env.example .env.local   # add GENIFFY_API_KEY and GEMINI_API_KEY
npm install && npm run dev
```

Never commit `.env` or `.env.local`. Keep `GENIFFY_API_KEY` in server code only.

## Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | Next.js 15 (App Router), React, TypeScript, Tailwind CSS (Vercel) |
| Backend | Next.js Node.js API Routes (Render) |
| AI model | Gemini (`gemini-3.5-flash-lite` via `@google/genai`) |
| Memory | Geniffy (`geniffy` Node SDK) |

## Team - Capture The Flag

| Name | Role | GitHub |
| --- | --- | --- |
| Soumyadeep Dey | Full-Stack & Architecture | [@SOUMYADEEPDEY1217](https://github.com/SOUMYADEEPDEY1217) |

## Submission checklist

- [x] The demo shows save, return, retrieve and continue
- [x] Geniffy is used in the core flow, with links to the files above
- [x] The 3-minute video and the slides (PDF) are linked
- [x] `.env.example` is included and no keys are committed
- [ ] The developer feedback form is submitted

---

<p align="center">Built at <a href="https://www.buildathon.studio1hq.com">Buildathon 2026</a> by Studio1 · Memory by <a href="https://geniffy.com">Geniffy</a></p>
