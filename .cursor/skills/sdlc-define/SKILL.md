---
name: sdlc-define
description: Start the ICM 01_define stage for a new feature or bug. Use when the user runs /sdlc-define or asks to define, brief, or clarify a feature or bug before design.
disable-model-invocation: true
---

# sdlc-define

Start the ICM `01_define` stage. Produce a short, testable brief only. Do not design or implement.

## Instructions

- Read AGENTS.md, then follow agents/01_define/CONTEXT.md exactly.
- Take the user’s request and turn it into a short, testable brief — even if they said “just build it.”
- Write brief.md (and optional notes.md) under agents/01_define/outputs/ (local only; never commit).
- No implementation detail in the brief.
- Present brief.md, walk the CONTEXT checklist, then stop. Do not design or write product code.

## Check

Do not proceed to `02_design` until a human reviews `brief.md` against the checklist and says **proceed**.
