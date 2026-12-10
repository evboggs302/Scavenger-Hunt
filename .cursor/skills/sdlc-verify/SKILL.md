---
name: sdlc-verify
description: Run the ICM 04_verify stage for a specific workstream slug. Use when the user runs /sdlc-verify or asks to verify lint, types, tests, Storybook, or Twilio after 03_implement.
disable-model-invocation: true
---

# sdlc-verify

Run the ICM `04_verify` stage for a specific workstream `<slug>`. Prove the change is safe to review/merge.

## Invocation

- `/sdlc-verify <slug>` — verify the specified workstream.
- `/sdlc-verify` — discover available workstreams under `agents/03_implement/outputs/`.

## Instructions

1. Read `AGENTS.md`, then follow `agents/04_verify/CONTEXT.md` exactly.
2. **Resolve `<slug>` dynamically:**
   - Inspect `agents/03_implement/outputs/` for `<slug>/change-log.md` directories.
   - If `<slug>` was provided, load matching artifacts for `<slug>` from `01_define` (`brief.md`), `02_design` (`test-plan.md`), and `03_implement` (`change-log.md`, optional `deviations.md`).
   - If `<slug>` was omitted:
     - **0 implementations:** stop and tell the user to run `/sdlc-implement` first.
     - **1 implementation:** select that `<slug>` automatically and state which `<slug>` is being verified.
     - **2+ implementations:** list each `<slug>` with its one-line summary, then **stop and ask** the user which `<slug>` to verify (do not guess).
3. Run the “Always” commands; exercise Storybook/Twilio locally if those surfaces changed.
4. Twilio/webhook: follow `agents/_shared/twilio.md` and the fixture checks in `agents/04_verify/CONTEXT.md` (`rawTwilioResponses`; never log tokens).
5. Write `verify-report.md` under `agents/04_verify/outputs/<slug>/` (local only; never commit), with `Slug: <slug>` at the top.
6. Mark each acceptance criterion from `agents/01_define/outputs/<slug>/brief.md` as done or not done.
7. Present the `<slug>`, artifact path, and `verify-report.md`, walk the checklist, then **stop**.

## Check

Stop when `agents/04_verify/outputs/<slug>/verify-report.md` is ready for human review against the checklist in `agents/04_verify/CONTEXT.md`. Do not claim merge-ready until the human reviews it. Failures return to `03_implement` (or earlier if the contract was wrong).
