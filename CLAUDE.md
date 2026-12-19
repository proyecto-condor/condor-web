# CLAUDE.md · condor-web

Rules for anyone (human or AI) writing code in this repo.

## Project in one paragraph

Proyecto Cóndor ("un mundo sin fraude") blocks phishing sites and malware downloads for ordinary people in Colombia and Ecuador, invisibly and for free, and reports every threat so it goes down for everyone. Five repos: `condor-backend` (detect, analyze, distribute, report), `condor-apps` (Android/iOS + shared Rust core), `condor-desktop` (Windows/macOS/Linux), `condor-web` (site: downloads, search, report), `condor-datos` (open threat data). Read `README.md`, then `docs/architecture.md`, `DESIGN.md`, the ADRs in `docs/adr/` and the spec in `docs/specs/` before any change.

## Non-negotiables

1. **User browsing never leaves the device, unless the person opts in.** No history, URLs, DNS queries, IPs or device IDs are sent or logged. By default the only thing that leaves a client is `{ hash, hour }` for a domain that is already listed. A client may also send rare visited domains (registrable domain only) and links from SMS (never sender or text) only when the person turns it on, off by default (owner decision, 2026-12-13; see condor-backend ADR 0010 and the condor-apps ADR).
2. **Invisible.** No new screen, setting, notification or permission without an issue that justifies it.
3. **Scope: phishing and malware only.** Anything else needs an issue first.
4. **A false positive is the worst bug.** Official brand domains are never blocked; appeals beat any other work.
5. **Never leave the user without internet.** Any failure in a client degrades to "allow and log".

## Language

- **Everything in English**: code, identifiers, file names, comments, commits, branches, PR titles and descriptions, docs (`README`, `docs/`, ADRs, `DESIGN.md`), routes.
- **Only exception: what visitors read**, in neutral Spanish, all of it in `src/i18n/es.ts` (one locale). Zero visible strings in JSX or data.

## Design rules

- **One responsibility per function, file and folder.** If you need "and" to describe it, split it.
- **What changes together lives together.** Code used by one case stays in that case's folder. It moves to a shared place only when two or more callers need it **and** change for the same reason, not because it looks similar.
- **Don't invent layers.** No rule to extract → no domain file. No helpers/utils drawers.
- **The domain is pure.** No IO, no network, no database, no real clock. Time comes in as a parameter (`now`) or through a `Clock` port.
- **Use cases orchestrate, they don't decide.** Fetch → ask the rule → store → notify.
- **Ports are written by the use case that needs them**, with business names (no generic CRUD). Adapters implement exactly one port and contain no business `if`s.
- **The composition root is the only place that names concrete adapters.**
- **Layer rules are enforced by tooling** (dependency-cruiser / workspace dependency test), not only by prose. A new rule goes into the tool config.
- **One source of truth** for any value or convention. If two places must stay in sync, a test fails when they don't.
- **Delete, don't shim.** Remove dead code, forwarding wrappers and extension points for things that never vary. No backwards-compat shims.
- **Special cases are design smells:** an `if` for one value, a param for one caller, an empty `catch`, a retry/sleep or a skipped test. Look for the design fix first; if the case stays, comment the external reason.
- Prefer extending an existing operation over adding a near-duplicate (`update` with optional fields, `list` with optional filters). Before creating a new route/case, search for one and say what you found.

## Errors

- Typed domain errors with a `kind` (`invalid`, `notFound`, `forbidden`, `conflict`, `tooManyRequests`, `internal`), mapped to transport status in one place.
- Never expose stack traces, SQL or internals to a client.
- No empty `catch`. No silent fallbacks except the explicit "allow and log" in clients.

## Comments and docs

- Avoid comments. Write one only for a non-obvious _why_ (an external fact the code can't show), in 1–2 lines. No history, no ticket narratives, no restating the code.
- Every planned or real folder has a `README.md` with its purpose and rules. Keep it true.
- A change to a concept updates its doc (`docs/`, folder README, ADR) **in the same PR**.
- Decisions go in `docs/adr/NNNN-*.md`. Read the ADRs of an area before touching it.

## Tests

- A test must fail on a regression, and only then. Test behaviour, not internals. Delete tests that can't fail.
- Each use case: unit test with literal doubles for its ports. Each domain rule: unit test. Cross-boundary flows: e2e with fake providers.
- Never call real external services in tests. Never use real malware; fixtures use reserved domains (`*.test`, `example.com`) and hashes.

## Security

- Never put a secret in code, docs, tests, logs or commits. Never read `.env*` or key files. Config is validated at startup and fails fast.
- Malicious URLs are written defanged in any human text: `hxxps://fake-bank[.]com`.
- Security issues you notice but don't fix go into `docs/to_solve_security.md` (where, severity, date, evidence, proposal) and are mentioned in your final summary.

## Workflow

- Read the issue and the spec requirement IDs it references (e.g. `DI-3`) before coding; cite them in the PR.
- Small PRs. Conventional Commits in English (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).
- Done means format + lint + typecheck + tests pass locally and in CI. Don't hand off with warnings.
- Every long-running process sets its own name (`condor-<role>`), never a bare `node` or binary default.
- Never mention AI tools in tags or release notes.

## Stack

Vite + React 19 + TypeScript (strict, no `any`), Tailwind v4 with tokens in `@theme`, prerendered to static HTML ([ADR 0001](docs/adr/0001-react-vite-prerendered.md)). oxlint + oxfmt, `tsc -b`, Vitest (`*.test.ts` next to the code) ([ADR 0005](docs/adr/0005-tooling.md)). `pnpm` only. TS everywhere, including configs and scripts.

## Structure (`@/` = `src/`; see `docs/architecture.md`)

```
src/main.tsx · entry-server.tsx   client hydration · prerender render
src/routes.ts                     path → route
src/resolvePage.tsx               composition root: route → page, meta, layout (knows every area)
src/lazyPages.ts                  every page but the home, one chunk each
src/ds/                           design system from Talkia, no domain: imports nothing from the site
src/shared/                       site chrome (Nav, Footer, layout), paths and links, page meta, defang, query hook
src/landing/                      the home (one screen) and its data
src/search/                       /search and /site/<domain>/: pages, components, rules/ (pure + tests), data/sites.json
src/report/                       /report
src/companies/                    /companies
src/how-it-works/                 /how-it-works
src/privacy/                      /privacy
src/i18n/es.ts                    every visible string
scripts/                          sites:sync (index + home counts from condor-datos), prerender
```

Imports ([ADR 0004](docs/adr/0004-what-changes-together-lives-together.md), enforced by oxlint): relative inside an area, `@/…` across; `ds/` imports nothing from the site; `shared/` never imports an area; areas never import each other (what two need moves to `shared/`).

## UI rules

Read [`DESIGN.md`](DESIGN.md) before creating or restyling a page. In short:

- Audience: non-technical people on low-end phones with prepaid data. Plain neutral Spanish, big touch targets, one main action per screen.
- The home is one screen, no scroll: little on screen, all of it moving. Inner pages are calm documents: hairlines, no gray boxes, color only with meaning.
- Static first: every page is prerendered. Home < 100 KB transferred (gzip); Lighthouse mobile ≥ 95.
- Business logic lives in `rules/` (pure `.ts` with tests), never inside components.
- Colors, fonts and animations only as `@theme` tokens; keyframes only inside `@theme`. System fonts, no web fonts.
- WCAG 2.1 AA: contrast, visible focus, keyboard and screen-reader friendly; `prefers-reduced-motion` stops every loop.
- No cookies, analytics or third-party scripts (except the privacy-respecting captcha). Strict CSP.
- Never render a clickable link to a malicious site: reported addresses are always defanged (`ds/Defanged`, `shared/defang`).
- Installers are never hosted here: link to GitHub Releases and show version + SHA-256.
- Anything reading the URL query uses `shared/useQueryParam` (prerendered pages have no query).
- Review your own UI: screenshot desktop and a 390 px phone, judge against `DESIGN.md`, fix, repeat.

## Commands

`pnpm dev` · `pnpm build` (client + SSR + prerender to `dist/`) · `pnpm preview` · `pnpm fmt` / `pnpm fmt:check` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm test:e2e` and `pnpm lighthouse` (after `pnpm build`) · `pnpm sites:sync` · `pnpm build:judare` (the build for `judare.com/condor/`, see `infra/README.md`). Done = `pnpm fmt:check && pnpm lint && pnpm typecheck && pnpm test`. The dev and preview servers are named `condor-web` (`vite.config.ts`).
