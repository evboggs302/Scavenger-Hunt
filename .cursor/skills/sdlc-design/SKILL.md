---
name: sdlc-design
description: Run the ICM 02_design stage after the brief is approved. Use when the user runs /sdlc-design or asks to design contracts or a test plan after 01_define.
disable-model-invocation: true
---

# sdlc-design

Run the ICM `02_design` stage after the brief is approved. Produce contracts only. Do not implement.

## Instructions

- Confirm agents/01_define/outputs/brief.md is approved.
- Read AGENTS.md, then follow agents/02_design/CONTEXT.md exactly.
- Produce contract.md and test-plan.md under agents/02_design/outputs/.
- Stop for human review. Do not implement.

## Check

Do not proceed to `03_implement` until a human has reviewed `contract.md` and `test-plan.md` against the checklist in `agents/02_design/CONTEXT.md`.
