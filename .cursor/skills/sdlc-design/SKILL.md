---
name: sdlc-design
description: Run the ICM 02_design stage after the brief is approved. Use when the user runs /sdlc-design or asks to design contracts or a test plan after 01_define.
disable-model-invocation: true
---

# sdlc-design

Run the ICM `02_design` stage after the brief is approved. Produce contracts only. Do not implement.

## Instructions

- Confirm agents/01_define/outputs/brief.md is approved (human said proceed).
- Read AGENTS.md, then follow agents/02_design/CONTEXT.md exactly.
- Point at agents/_shared/ (graphql, twilio when SMS/webhook, typescript, testing); do not copy those rules into the stage folder.
- Produce contract.md and test-plan.md under agents/02_design/outputs/ (local only; never commit).
- If this stage edits real SDL/operations, run yarn codegen in server/ then client/; usually defer codegen to 03.
- Present the artifacts, walk the CONTEXT checklist, then stop. Do not implement.

## Check

Do not proceed to `03_implement` until a human reviews `contract.md` and `test-plan.md` against the checklist and says **proceed**.
