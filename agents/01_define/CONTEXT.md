# 01_define — Clarify feature or bug

## Inputs

- User ask, issue, or PR comment (paste or link into the brief)
- `AGENTS.md` (routing)
- Existing product surfaces relevant to the ask — skim via `agents/_shared/code-map.md`
- Optional: prior stage leftovers only if re-opening a stalled change

## What it does

Turn a raw request into a short, testable brief. No code changes in this stage.

Capture:

- Problem / goal in one sentence
- Actors (organizer, team/player via SMS, system)
- In-scope / out-of-scope
- Affected domains (hunts, clues, teams, responses, Twilio, Stripe, auth, results)
- Acceptance criteria as observable checks
- Open questions that block design

## Outputs

Write under `agents/01_define/outputs/` (gitignored, local only — create the folder if needed):

| File | Purpose |
| --- | --- |
| `brief.md` | Goal, scope, acceptance criteria, domains, questions |
| `notes.md` | Optional scratch; keep disposable |

## How it is checked

**Human review** of `brief.md`:

- [ ] Goal is one clear sentence
- [ ] Acceptance criteria are binary / observable
- [ ] Scope names concrete folders or GraphQL types when known
- [ ] Open questions are listed (or explicitly “none”)
- [ ] No implementation detail that belongs in `02_design`

Pass → proceed to `agents/02_design/`. Fail → revise brief; do not design yet.

## Shared refs

- `agents/_shared/code-map.md`
