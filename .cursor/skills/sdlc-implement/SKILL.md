---
name: sdlc-implement
description: Run the ICM 03_implement stage after the contract is approved. Use when the user runs /sdlc-implement or asks to implement against an approved 02_design contract.
disable-model-invocation: true
---

# sdlc-implement

Run the ICM `03_implement` stage after the contract is approved. Implement code and tests; do not skip ahead to full `04_verify` beyond the smoke commands listed here.

## Instructions

- Brief and contract are approved.
- Read AGENTS.md, then follow agents/03_implement/CONTEXT.md exactly.
- Implement in client/ and/or server/, regenerate codegen when needed, write the required tests.
- Produce change-log.md (and deviations.md only if needed) under agents/03_implement/outputs/.
- Run the smoke commands listed in the CONTEXT.md and report results.

## Check

Do not proceed to `04_verify` until smoke commands pass and a human has reviewed the diff plus `change-log.md` (and `deviations.md` if present) against the checklist in `agents/03_implement/CONTEXT.md`.
