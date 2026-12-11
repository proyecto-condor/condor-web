# `search/` · Search and site pages

`/search` (WS-1…WS-3) and `/site/<domain>/` (WS-4).

- `rules/`: pure, tested. `normalize-query` (domain from a URL or pasted SMS), `build-index` (the index from `condor-datos`, stats), `verdict` (what to say about a domain), `field-labels`.
- `components/`: `Verdict`, `SiteProps`.
- `data/sites.json`: versioned snapshot, written by `pnpm sites:sync`; never edit by hand. Loaded as its own chunk on the first search.
- `meta.ts`: the pages' head.
