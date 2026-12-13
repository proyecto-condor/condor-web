# `tests/e2e`

Real-browser tests with Playwright on a mobile viewport (Pixel 5), against the prerendered `dist/` served by `vite preview`. One file per flow. They never call the real backend. Visible text is matched through `src/i18n/es.ts`, so a copy change doesn't break them.

```
pnpm build && pnpm test:e2e     # Playwright + axe
pnpm build && pnpm lighthouse   # acceptance criterion 5
```

| File                    | Covers                                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| `search.spec.ts`        | WS-1 to WS-3 and acceptance criterion 2: the reported domain is found in SMS text, URLs and their variants |
| `site.spec.ts`          | WS-4 and WS-5: site pages, and no page links to a listed domain                                            |
| `report.spec.ts`        | The `/report` bridge: the link arrives defanged                                                            |
| `accessibility.spec.ts` | WCAG 2.1 AA with axe on every page                                                                         |
| `home.spec.ts`          | The home's 100 KB budget (§4) and acceptance criterion 1                                                   |
| `security.spec.ts`      | §4: the security headers, and that no page breaks its Content-Security-Policy                              |

`scripts/lighthouse.ts` judges the median of three runs per page.

## Known failures

A test for a known, open problem is marked `test.fail(true, '<issue URL>')`: CI stays green while it fails, and turns red the day it passes ("Expected to fail, but passed"), so whoever fixes the problem removes the mark.

| Test                                     | Issue |
| ---------------------------------------- | ----- |
| color contrast on every page             | #11   |
| home under 100 KB                        | #11   |
| acceptance criterion 1 (Android install) | #3    |

The home's Lighthouse score is printed but not judged until #11, since it swings between runs.

## Not covered yet

- `/companies` (#10, not merged yet), report and appeal against the backend (acceptance criteria 3 and 4), subscribing and downloads: each comes with its feature.
- No visible text outside `src/i18n/es.ts`.
