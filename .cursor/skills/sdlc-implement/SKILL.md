---
name: sdlc-implement
description: Run the ICM 03_implement stage for a specific workstream slug after its contract is approved. Use when the user runs /sdlc-implement or asks to implement against an approved 02_design contract.
disable-model-invocation: true
---

# sdlc-implement

Run the ICM `03_implement` stage for a specific workstream `<slug>` after its brief and contract are approved. Implement code and tests; do not skip ahead to full `04_verify` beyond the smoke commands listed here.

## Invocation

- `/sdlc-implement <slug>` — implement the specified workstream.
- `/sdlc-implement` — discover available workstreams under `agents/02_design/outputs/`.

## Instructions

1. Read `AGENTS.md`, then follow `agents/03_implement/CONTEXT.md` exactly.
2. **Resolve `<slug>` dynamically:**
   - Inspect `agents/02_design/outputs/` for `<slug>/contract.md` directories.
   - If `<slug>` was provided, verify `agents/01_define/outputs/<slug>/brief.md`, `agents/02_design/outputs/<slug>/contract.md`, and `agents/02_design/outputs/<slug>/test-plan.md` exist (if not, list available slugs and stop).
   - If `<slug>` was omitted:
     - **0 designs:** stop and tell the user to run `/sdlc-design` first.
     - **1 design:** select that `<slug>` automatically and state which `<slug>` is being implemented.
     - **2+ designs:** list each `<slug>` with its one-line Goal and `Status`, then **stop and ask** the user which `<slug>` to implement (do not guess).
3. Confirm the `<slug>` brief and contract are approved before writing product code.
4. Implement only in product directories (`client/` and/or `server/`, or any new service directory approved in `contract.md`). When SDL or operations change: `cd server && yarn codegen`, then `cd client && yarn codegen`. Never hand-edit generated files.
5. Twilio/webhook changes: follow `agents/_shared/twilio.md` (subaccount signature verify; never log tokens).
6. Write `change-log.md` (and `deviations.md` only if needed) under `agents/03_implement/outputs/<slug>/` (local only; never commit), with `Slug: <slug>` at the top.
7. Run the smoke commands listed in `agents/03_implement/CONTEXT.md`, present the `<slug>`, diff summary, and `change-log.md`, walk the checklist, and show the exact next command (`/sdlc-verify <slug>`) — then **stop**.

## Check

Do not proceed to `04_verify` until smoke commands pass and a human reviews the diff plus `agents/03_implement/outputs/<slug>/change-log.md` (and `deviations.md` if present) against the checklist and says **proceed**.
