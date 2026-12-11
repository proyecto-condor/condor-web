# 0005 · Tooling: oxlint, oxfmt, tsc, Vitest, pnpm

- **Status:** Accepted
- **Date:** 2026-12-10

## Decision

- **Format**: oxfmt (`.oxfmtrc.json`: single quotes, no semicolons, width 100). `pnpm fmt` / `pnpm fmt:check`.
- **Lint**: oxlint with the `react`, `typescript`, `oxc`, `import` and `jsx-a11y` plugins, correctness as errors. Layer rules live here too (ADR 0004). Zero warnings.
- **Types**: `tsc -b` over `tsconfig.app.json` (src) and `tsconfig.node.json` (configs, scripts); strict, `noUncheckedIndexedAccess`, no `any`.
- **Tests**: Vitest, `*.test.ts` next to the code. Rules (`*/rules/`) are pure and always tested.
- **Packages**: pnpm only.

Done = `pnpm fmt:check && pnpm lint && pnpm typecheck && pnpm test`, and `pnpm build` in CI.

## Rejected alternatives

- ESLint + Prettier: slower, more config, and not what our other front uses.

## Consequences

- Same commands and config as Talkia's front; switching repos costs nothing.
