# TypeScript conventions

- **Packages:** root (lint/prettier/husky), `client/` (Vite React 19), `server/` (Apollo + Express, `tsx` in dev).
- **Module type:** ESM (`"type": "module"`). Prefer named exports.
- **Strictness:** use package `tsc-check` (`tsc --noEmit`). Fix type errors; do not weaken configs for convenience.
- **Path aliases:** follow existing `@models`, `@utils`, `@/` (server) and client Vite/tsconfig aliases — do not invent new alias roots without updating configs.
- **Client UI:** MUI + styled-components/emotion already in tree; match nearby feature patterns. When a task uses Mantine, look up components with the Mantine MCP (`agents/_shared/mcp.md`).
- **Forms:** react-hook-form + zod where existing features do.
- **Functional style:** ramda (client) / fp-ts (server) appear in places — match local file style; do not rewrite for purity.
- **Generated code:** never hand-edit `client/src/generated/` or `server/generated/`. Change SDL/operations and run `yarn codegen` in that package.
- **Formatting:** Prettier (`.prettierrc.js`); ESLint 9 flat config at repo root. Run `yarn prettier` / `yarn lint-fix` before verify.
