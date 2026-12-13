# `shared/`

What more than one area needs, and the site's chrome: `Nav`, `Footer`, `SiteLayout`; `IconHeadline` (the serif headline with app icons, `data/apps.ts`); `paths.ts` (every route and outside link); `meta.ts` (what a page puts in `<head>`); `defang.ts`; `useQueryParam`; `siteStats` (counts written by `pnpm sites:sync`).

Never imports an area.
