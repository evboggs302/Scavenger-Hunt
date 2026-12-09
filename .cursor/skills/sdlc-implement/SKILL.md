---
name: sdlc-implement
description: Run the ICM 03_implement stage after the contract is approved. Use when the user runs /sdlc-implement or asks to implement against an approved 02_design contract.
disable-model-invocation: true
---

# sdlc-implement

Run the ICM `03_implement` stage after the contract is approved. Implement code and tests; do not skip ahead to full `04_verify` beyond the smoke commands listed here.

## Instructions

- Brief and contract are approved (human said proceed).
- Read AGENTS.md, then follow agents/03_implement/CONTEXT.md exactly.
- Implement only in client/ and/or server/. When SDL or operations change: `cd server && yarn codegen`, then `cd client && yarn codegen`. Never hand-edit generated files.
- Twilio/webhook changes: follow agents/_shared/twilio.md (signature verify; never log tokens).
- Produce change-log.md (and deviations.md only if needed) under agents/03_implement/outputs/ (local only; never commit).
- Run the smoke commands listed in CONTEXT.md, present the diff + change-log, walk the checklist, then stop.

## Check

Do not proceed to `04_verify` until smoke commands pass and a human reviews the diff plus `change-log.md` (and `deviations.md` if present) against the checklist and says **proceed**.
