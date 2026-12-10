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
- Open questions, each with a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored.

When the ask touches Stripe, Mantine, local data, or a CI failure, follow `agents/_shared/mcp.md` and use that server to name the real surface. The brief still has no API shapes or implementation plans.

## Outputs

Write under `agents/01_define/outputs/<slug>/` (gitignored, local only — create the folder if needed, using a concise kebab-case `<slug>` per workstream so multiple defines can coexist):

| File       | Purpose                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------ |
| `brief.md` | `Slug`, `Status`, goal, scope, acceptance criteria, domains, open questions with responses |
| `notes.md` | Optional scratch; keep disposable                                                          |

Do **not** commit these files. Do **not** bury the brief inside `client/` or `server/`.

## How it is checked

**Human review** of `brief.md`:

- [ ] Goal is one clear sentence
- [ ] Acceptance criteria are binary / observable
- [ ] Scope names concrete folders or GraphQL types when known
- [ ] Every open question for this slug has a response (`agents/_shared/stage-gates.md`). A response shows the question was read and not ignored.
- [ ] No implementation detail that belongs in `02_design` (no resolvers, components, codegen steps, or file-by-file plans)
- [ ] Matching MCP consulted when the ask touches Stripe, Mantine, local data, or a CI failure (`agents/_shared/mcp.md`), or marked not applicable

### Gate (hard stop)

1. Write the outputs above.
2. Present `brief.md` (path + contents or clear summary) to the human.
3. Walk the checklist aloud or in chat.
4. Confirm every open question for this slug has a response (`agents/_shared/stage-gates.md`). A missing response fails the gate. **proceed** applies after those responses are already written.
5. **Stop.** Do not open `02_design`, edit product code, or claim the feature is designed until the human says **proceed**.

Pass → proceed to `agents/02_design/`. Fail → revise brief; do not design yet.

## Shared refs

- `agents/_shared/code-map.md`
- `agents/_shared/mcp.md`
- `agents/_shared/stage-gates.md`
