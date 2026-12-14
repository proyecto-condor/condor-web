# `src/`

The site. `main.tsx` hydrates a prerendered page; `entry-server.tsx` renders every page at build time; `routes.ts` maps a path to a route and `resolvePage.tsx` (the composition root, the file that knows every area) maps a route to its page, meta and layout. `lazyPages.ts` makes every page but the home its own chunk, to keep the home within its weight budget.

| Folder                                | What                                                        | May import                |
| ------------------------------------- | ----------------------------------------------------------- | ------------------------- |
| `ds/`                                 | Design system from Talkia, no domain                        | nothing from the site     |
| `shared/`                             | Site chrome, paths and links, page meta, defang, query hook | `ds/`, `i18n/`            |
| `landing/`                            | The home                                                    | `ds/`, `shared/`, `i18n/` |
| `search/`                             | Search and site pages                                       | `ds/`, `shared/`, `i18n/` |
| `report/`                             | Report a site                                               | `ds/`, `shared/`, `i18n/` |
| `companies/`                          | What brands and providers get                               | `ds/`, `shared/`, `i18n/` |
| `downloads/`                          | Installers from releases                                    | `ds/`, `shared/`, `i18n/` |
| `how-it-works/`, `learn/`, `privacy/` | Content pages                                               | `ds/`, `shared/`, `i18n/` |
| `i18n/`                               | Every visible string (`es.ts`)                              | nothing                   |

Enforced by oxlint (`.oxlintrc.json`). See ADR 0004.
