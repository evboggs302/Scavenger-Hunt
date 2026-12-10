---
name: sdlc-define
description: Start or revise the ICM 01_define stage for a new feature or bug, scoped by workstream slug so multiple defines can coexist. Use when the user runs /sdlc-define or asks to define, brief, or clarify a feature or bug before design.
disable-model-invocation: true
---

# sdlc-define

Start or revise the ICM `01_define` stage for a specific workstream `<slug>`. Produce a short, testable brief only. Do not design or implement.

## Invocation

- `/sdlc-define <request>` — derive a concise kebab-case `<slug>` from the request.
- `/sdlc-define <slug> <request>` — use the explicit `<slug>` (create new or revise existing).

## Instructions

1. Read `AGENTS.md`, then follow `agents/01_define/CONTEXT.md` exactly.
2. **Resolve `<slug>` dynamically:**
   - Check existing directories under `agents/01_define/outputs/` so parallel defines never clobber each other.
   - If the user passed an explicit `<slug>`, use it. If `agents/01_define/outputs/<slug>/brief.md` already exists and the user is revising it, update it in place; if it looks like a collision with an unrelated workstream, ask whether to revise or pick a new `<slug>`.
   - If no `<slug>` was provided, derive a short kebab-case `<slug>` (2–5 words, e.g. `twilio-inbound-server`) that does not collide with an existing folder in `agents/01_define/outputs/`.
3. Turn the user’s request into a short, testable brief — even if they said “just build it.” No implementation detail in the brief.
4. Write `brief.md` (and optional `notes.md`) under `agents/01_define/outputs/<slug>/` (local only; never commit).
   - Include `Slug: <slug>` and `Status: draft` at the top of `brief.md` (update to `Status: approved` only after the human says **proceed**).
5. Present the `<slug>`, artifact path, and `brief.md` summary, walk the `01_define` CONTEXT checklist, and show the exact next command (`/sdlc-design <slug>`) for when they approve — then **stop**. Do not design or write product code.

## Check

Do not proceed to `02_design` until a human reviews `agents/01_define/outputs/<slug>/brief.md` against the checklist and says **proceed**.
