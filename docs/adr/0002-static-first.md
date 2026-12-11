# 0002 · Static first

- **Status:** Accepted
- **Date:** 2026-12-07 (updated 2026-12-10)

## Context

The audience uses low-end phones with prepaid data. The site must keep working when the backend is down.

## Decision

Every page is prerendered at build time ([ADR 0001](0001-react-vite-prerendered.md)); site pages come from a versioned snapshot of `condor-datos` (`src/search/data/sites.json`). The search loads that index as its own chunk on the first search, so pages stay light. Only live search and forms will talk to the backend; if it doesn't answer, search falls back to the static index.

Site pages live at `/site/<domain>/`, with a trailing slash: a domain has dots, and without the slash static hosts read its last label as a file extension.

## Consequences

- The site must be rebuilt when `condor-datos` changes: `refresh-sites` runs daily and opens a PR.
- Budget: home under 100 KB transferred (HTML + CSS + JS, gzip). React is most of it; watch every dependency.
