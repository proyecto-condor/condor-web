# 0001 · React + Vite, prerendered to static HTML

- **Status:** Accepted (supersedes "Nuxt, organized by feature")
- **Date:** 2026-12-10

## Context

The site started on Nuxt. The rest of our front-end work (Talkia's `employees/frontend`) runs on Vite + React 19 + TypeScript + Tailwind v4 with oxlint and oxfmt, and its design system is what we want this site to look like. Two stacks means two sets of rules, two design systems and nothing shared.

## Decision

`condor-web` is Vite + React 19 + TypeScript (strict) + Tailwind v4, built into static HTML: `vite build` for the client, `vite build --ssr src/entry-server.tsx` for the server render, then `scripts/prerender.ts` writes one HTML file per route (home, search, report, one per reported site, 404) and the client hydrates it. No framework router: `src/routes.ts` parses the path and `src/resolvePage.tsx` picks the page.

## Rejected alternatives

- Keep Nuxt: works, but shares nothing with the design system we copy and the rules we already follow.
- A React meta-framework (Next, Remix, Astro): more than we need for a handful of static pages; a 60-line prerender script does it.
- Client-only SPA: blank page until JS loads, no indexable site pages (WS-4).

## Consequences

- One mental model across our fronts; DS components can be copied as they are.
- We own the prerender: head tags, page data (`<script id="page-data">`) and the 404 live in `scripts/prerender.ts`.
- Anything that reads the URL query must not run during prerender: use `shared/useQueryParam` (server snapshot `null`).
