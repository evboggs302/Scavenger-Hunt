---
name: sdlc-verify
description: Run the ICM 04_verify stage. Use when the user runs /sdlc-verify or asks to verify lint, types, tests, Storybook, or Twilio after 03_implement.
disable-model-invocation: true
---

# sdlc-verify

Run the ICM `04_verify` stage. Prove the change is safe to review/merge.

## Instructions

- Read AGENTS.md, then follow agents/04_verify/CONTEXT.md exactly.
- Run the “Always” commands, exercise Storybook/Twilio locally if those surfaces changed.
- Write verify-report.md under agents/04_verify/outputs/.
- Mark each acceptance criterion from the brief as done or not done.

## Check

Stop when `verify-report.md` is ready for human review against the checklist in `agents/04_verify/CONTEXT.md`. Failures return to `03_implement` (or earlier if the contract was wrong).
