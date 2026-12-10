# 01_define — Clarify feature or bug

## Inputs

- User ask, issue, or PR comment (paste or link into the brief)
- `AGENTS.md` (routing)
- Existing product surfaces relevant to the ask — skim via `agents/_shared/code-map.md`
- Optional: prior stage leftovers only if re-opening a stalled change

## What it does

Turn a raw request into a short, testable brief. No code changes in this stage.

Even if the ask is “just build it,” still write a brief first. Do not invent API shapes, file diffs, or implementation plans here.

Capture:

- Problem / goal in one sentence
- Actors (organizer, team/player via SMS, system)
- In-scope / out-of-scope
- Affected domains (hunts, clues, teams, responses, Twilio, Stripe, auth, results)
- Acceptance criteria as observable checks
- Open questions that block design

## Outputs

Write under `agents/01_define/outputs/<slug>/` (gitignored, local only — create the folder if needed, using a concise kebab-case `<slug>` per workstream so multiple defines can coexist):

| File       | Purpose                                                                |
| ---------- | ---------------------------------------------------------------------- |
| `brief.md` | `Slug`, `Status`, goal, scope, acceptance criteria, domains, questions |
| `notes.md` | Optional scratch; keep disposable                                      |

Do **not** commit these files. Do **not** bury the brief inside `client/` or `server/`.

## How it is checked

**Human review** of `brief.md`:

- [ ] Goal is one clear sentence
- [ ] Acceptance criteria are binary / observable
- [ ] Scope names concrete folders or GraphQL types when known
- [ ] Open questions are listed (or explicitly “none”)
- [ ] No implementation detail that belongs in `02_design` (no resolvers, components, codegen steps, or file-by-file plans)

### Gate (hard stop)

1. Write the outputs above.
2. Present `brief.md` (path + contents or clear summary) to the human.
3. Walk the checklist aloud or in chat.
4. **Stop.** Do not open `02_design`, edit product code, or claim the feature is designed until the human says **proceed**.

Pass → proceed to `agents/02_design/`. Fail → revise brief; do not design yet.

## Shared refs

- `agents/_shared/code-map.md`
