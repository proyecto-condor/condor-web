# `condor-web` architecture

Cóndor's public face: where people get the protection, check whether a site is fraud and report it, and where companies will subscribe to alerts for their brand. Vite + React + TypeScript, prerendered to static HTML ([ADR 0001](adr/0001-react-vite-prerendered.md)).

## Overview

```mermaid
flowchart LR
    V[Visitor] --> WEB[condor-web]
    WEB -->|downloads| REL[GitHub Releases<br/>condor-apps · condor-desktop]
    WEB -->|search · site page| IDX[static index<br/>from condor-datos]
    WEB -.->|report · appeal · companies<br/>planned| BE[condor-backend]
    WEB -->|open data| DATA[condor-datos]
```

## Routes

| Route             | Page                                                   | Area               |
| ----------------- | ------------------------------------------------------ | ------------------ |
| `/`               | Home: one screen, no scroll                            | `landing/`         |
| `/downloads`      | Installer metadata from releases; coming soon if none  | `downloads/`       |
| `/search?q=`      | Check a link or pasted SMS (WS-1…WS-3)                 | `search/`          |
| `/site/<domain>/` | One page per reported site, indexable (WS-4)           | `search/`          |
| `/report?link=`   | Report a site (for now, to the open data's issue form) | `report/`          |
| `/companies`      | Open data for brands and providers (WE-1, WE-3)        | `companies/`       |
| `/how-it-works`   | How Cóndor protects, no jargon (WC-1)                  | `how-it-works/`    |
| `/learn`          | Guides to spot a scam, with real cases (WC-2)          | `learn/`           |
| `/privacy`        | What leaves the device and what doesn't (WC-3)         | `privacy/`         |
| `/404`            | Not found                                              | `src/NotFound.tsx` |

## Build

Before the bundle, `pnpm releases:sync` reads public GitHub Releases into the shared installer catalog. No stable release means coming soon; incomplete metadata and API failures stop the build. `pnpm build:offline` uses the existing catalog for fixture tests.

1. `vite build`: the client bundle (`src/main.tsx`), and the search index as its own chunk.
2. `vite build --ssr src/entry-server.tsx`: `pages()` lists every route (one per reported site), `render()` renders one.
3. `scripts/prerender.ts`: writes `dist/<route>/index.html` with the head (title, description, Open Graph, JSON-LD) and, for a site page, its record in `<script id="page-data">`. The client hydrates the same markup with the same data.

## Structure

See [`CLAUDE.md`](../CLAUDE.md) › Structure, and each folder's `README.md`. Layer rules are enforced by oxlint ([ADR 0004](adr/0004-what-changes-together-lives-together.md)).

## Key decisions

- **Fast on a low-end phone with prepaid data.** Everything prerendered; the index (~25 KB gzip) loads only on the first search ([ADR 0002](adr/0002-static-first.md)).
- **Installers come from GitHub Releases**, with version and SHA-256 shown ([ADR 0003](adr/0003-installers-from-github-releases.md)).
- **No tracking cookies or third-party analytics.**
- **Strict CSP and security headers** are listed in `security-headers.json`; `vite preview` sends them so the e2e tests run under the real policy ([ADR 0007](adr/0007-security-headers.md)). The nginx config for `judare.com/condor/` sends the same list ([`infra/`](../infra/README.md)).
- **Any base path.** `SITE_BASE` serves the build under a sub-path; links and `public/` files go through `src/shared/base.ts`, never a bare `/…`.
- **Site pages are indexable**: whoever searches "¿es seguro pagos-emcali.st?" should find Cóndor. They come from a versioned snapshot of `condor-datos` (`src/search/data/sites.json`, plus the home's counts in `src/shared/data/site-stats.json`); the `refresh-sites` workflow regenerates both daily.
- **Never a clickable link to a malicious site.** Every reported address is shown defanged; a site page's only external links are its public `https` sources.
- **Talkia's design language** ([ADR 0006](adr/0006-design-language.md), [`DESIGN.md`](../DESIGN.md)).
