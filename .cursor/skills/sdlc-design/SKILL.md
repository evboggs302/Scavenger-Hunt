---
name: sdlc-design
description: Run the ICM 02_design stage for a specific workstream slug after its brief is approved. Use when the user runs /sdlc-design or asks to design contracts or a test plan after 01_define.
disable-model-invocation: true
---

# sdlc-design

Run the ICM `02_design` stage for a specific workstream `<slug>` after its brief is approved. Produce contracts and a test plan only. Do not implement.

## Invocation

- `/sdlc-design <slug>` — design the specified workstream.
- `/sdlc-design` — discover available workstreams under `agents/01_define/outputs/`.

## Instructions

1. Read `AGENTS.md`, then follow `agents/02_design/CONTEXT.md` exactly.
2. **Resolve `<slug>` dynamically:**
   - Inspect `agents/01_define/outputs/` for `<slug>/brief.md` directories.
   - If `<slug>` was provided, verify `agents/01_define/outputs/<slug>/brief.md` exists (if not, list available slugs and stop).
   - If `<slug>` was omitted:
     - **0 briefs:** stop and tell the user to run `/sdlc-define` first.
     - **1 brief:** select that `<slug>` automatically and state which `<slug>` is being designed.
     - **2+ briefs:** list each `<slug>` with its one-line Goal and `Status`, then **stop and ask** the user which `<slug>` to advance (do not guess).
3. Confirm `agents/01_define/outputs/<slug>/brief.md` is approved (human said proceed or explicitly confirmed advancing that `<slug>`). If it is still `Status: draft` and the user has not explicitly approved it, confirm before designing.
4. Point at `agents/_shared/` (`graphql.md`, `twilio.md` when SMS/MMS/webhook, `typescript.md`, `testing.md`); do not copy those rules into the stage folder.
5. Write `contract.md` and `test-plan.md` under `agents/02_design/outputs/<slug>/` (local only; never commit), with `Slug: <slug>` and `Status: draft` at the top.
6. If this stage edits real SDL/operations, run `yarn codegen` in `server/` then `client/`; usually defer codegen to `03_implement`.
7. Present the `<slug>`, artifact paths, and summary, walk the `02_design` CONTEXT checklist, and show the exact next command (`/sdlc-implement <slug>`) — then **stop**. Do not implement.

## Check

Do not proceed to `03_implement` until a human reviews `agents/02_design/outputs/<slug>/contract.md` and `test-plan.md` against the checklist and says **proceed**.
