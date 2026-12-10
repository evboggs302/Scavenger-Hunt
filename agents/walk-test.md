# Walk-test — fresh agent orientation

**Date:** 2026-12-08  
**Method:** Read-only pass as if no prior memory. Only `AGENTS.md` and stage `CONTEXT.md` files (plus linked `_shared/` when a stage names them).

Re-run this after any structural change to `AGENTS.md`, stage folders, slash skills, or `_shared/` paths. Drop a fresh agent (or new chat) on `AGENTS.md` and confirm it orients without extra prompting.

## Steps exercised

1. Open `AGENTS.md` → know this is client + server + Twilio + Render, and that work runs through `agents/01`–`04` with hard stop gates.
2. Pick “new feature” → routed to `agents/01_define/CONTEXT.md` (or `/sdlc-define`); brief only; stop and show artifacts before proceed.
3. From 01 outputs, 02 lists contract inputs and `_shared/graphql.md` / `twilio.md`; codegen order called out; stop for proceed.
4. 03 points at real product paths, requires `yarn codegen` in `server/` then `client/` when SDL/ops change, and check commands without restating TS/Twilio rules.
5. 04 lists verify commands, Storybook, Twilio fixture checks, and CI/deploy pointers; stop on `verify-report.md`.
6. `agents/_shared/code-map.md` answers “where does X live?” without moving code.

## Result

**Pass.** A new agent can:

- Orient on repo layout from the root router
- Know the next folder to open for feature work
- Treat stage checklists as gates (show artifacts; wait for “proceed”)
- Find stable rules once (in `_shared/`) instead of hunting README/CI ad hoc
- See where stage artifacts must be written (`outputs/`, gitignored)
- Distinguish catalog/contract/factory/product without rearranging `client/` or `server/`

## Gaps noted (non-blocking)

- Stage `outputs/` are gitignored and local-only; create the folder when writing artifacts.
- README remains the human install guide; agents should not treat it as the workflow router.
- `yarn sdlc-status` reports each slug from whichever stage folder or git worktree holds its artifacts on that computer. SDLC slash skills run in the local checkout, not on a cloud agent (`agents/_shared/local-disk.md`). They do not enforce stage order. Human review checklists in each `CONTEXT.md` stay the gate.
- Shipping stays in `04_verify` (plus PR rules); there is no separate `05_ship` stage.

## What to avoid (kickoff + agents)

- Dumping the whole feature request and saying “just build it” — always start at `01_define`
- Writing implementation details into `brief.md` or inventing contracts inside design docs that belong in code later
- Copy-pasting long `_shared/` rules into stage folders
- Committing stage `outputs/` or hand-editing `*/generated/`

## Addendum (2026-12-10)

`agents/_shared/mcp.md` is the one place that says which MCP server to use. `AGENTS.md` routes to it. Stage contexts, slash skills, subagents, and `.cursor/rules/use-mcp.mdc` point at that file.

## Addendum (2026-12-10) — open questions

A stage proceeds only after the human says **proceed** and every open question for that slug has a response. A response shows the question was read and not ignored. The rule is `agents/_shared/stage-gates.md`. Each stage context, subagent, and the root router point at that file. The next stage reads earlier artifacts and stays put while any question still has no response.

## Recommended first real run

Use a **small, cross-cutting** feature (schema + UI + optional SMS) so all four stages get exercised end-to-end. That surfaces gaps in contracts or shared rules faster than a UI-only or server-only change.
