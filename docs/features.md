# Features

Summary of each feature and its rules. Visitor-facing text is Spanish (`src/i18n/es.ts`); code and docs are English. Requirement IDs refer to [spec 0001](specs/0001-web-first-scope.md). Decisions are in [`adr/`](adr/).

## Routes

| Route                | Page                                                         | Feature         | Status                                             |
| -------------------- | ------------------------------------------------------------ | --------------- | -------------------------------------------------- |
| `/`                  | Home: what Cóndor is in 10 seconds, plus the download button | `downloads`     | implemented                                        |
| `/downloads`         | All installers, versions and hashes                          | `downloads`     | implemented (no stable release yet: "coming soon") |
| `/search` (`?q=`)    | Site search                                                  | `search`        | implemented                                        |
| `/site/<domain>`     | Public, indexable page for a reported site                   | `search`        | implemented                                        |
| `/report` (`?link=`) | Report a suspicious site                                     | `report`        | bridge to `condor-datos`                           |
| `/appeal`            | Appeal a block                                               | `appeal`        | planned                                            |
| `/companies`         | Open data and alerts for brands and providers                | `subscriptions` | no alerts yet (WE-2)                               |
| `/data`              | Open data                                                    | `open-data`     | planned                                            |
| `/how-it-works`      | How Cóndor protects, no jargon                               | content         | implemented                                        |
| `/learn`             | Guides: how to spot a scam                                   | content         | implemented                                        |
| `/privacy`           | What data leaves the device (almost none) and why            | content         | implemented                                        |

Page components hold no business logic: a business `if` belongs in the feature's `rules/`.

## Requirement status (as of 2026-12-13)

| Area           | Done                                                       | Pending                                                                                                         |
| -------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Downloads      | WD-1, WD-2, WD-4                                           | WD-3 (real installer screenshots, Play Store URL); no stable release exists                                     |
| Search         | WS-1 to WS-5                                               | Live search through `condor-backend` (reserved)                                                                 |
| Report         | WR-4; WR-1 as a bridge to the open data form               | WR-1 screenshot, WR-2, WR-3 (backend)                                                                           |
| Appeal         |                                                            | WA-1, WA-2 (backend; no `/appeal` page)                                                                         |
| Companies      | WE-1, WE-3 (open data links)                               | WE-2 (backend); per-brand feed not published by `condor-datos`                                                  |
| Content        | WC-1, WC-2, WC-3                                           |                                                                                                                 |
| Non-functional | AA contrast fixes, strict CSP and headers, e2e + axe in CI | Home page weight and Lighthouse score ([#11](https://github.com/proyecto-condor/condor-web/issues/11)); hosting |

## Appeal

For owners of legitimate sites blocked by mistake: they request a review and follow its status. Response target: < 24 h.

- Planned rule: `appeal-form.ts`, form validation and domain-ownership proof (DNS TXT record or a file on the site).
- Backend: `POST /threats/appeals/create`.

## Downloads

Detects the visitor's OS and offers the right installer: signed APK and Windows MSI today; iOS, macOS and Linux show as coming soon. Shows version, date, size and SHA-256 hash of each file.

- `src/shared/downloads/` holds the installer catalog (`installers.json`); `pnpm releases:sync` fills it from the public GitHub Releases of `condor-apps` and `condor-desktop` at build time ([`scripts/releases/`](../scripts/releases/README.md)). Neither repo has published a stable release, so the catalog is empty and every platform shows "coming soon".
- The home's device pills are platform-aware (`src/landing/DevicePills.tsx`).

## Open data

Explains what is in `condor-datos`, how to download it (CSV, JSON, domain list) and how to use it in a DNS, firewall or bank.

- No rules of its own: presentation only.
- Reads files from `condor-datos` (public read).

## Report

Minimal form: the suspicious link, how it arrived (SMS, WhatsApp, email, social) and, optionally, a screenshot. No account and no personal data.

- Planned rules: `report-form.ts` (form validation, Zod) and `defang.ts` (shows the user the defanged URL so they don't open it by mistake).
- Backend: `POST /ingestion/community` (with captcha).

## Subscriptions (companies)

Page for brands, banks and providers (`src/companies/`): links to the open data today (WE-1, WE-3); subscribing to a brand's alerts by email or webhook (WE-2) waits for the backend. The per-brand JSON feed of WE-3 is not published by `condor-datos` yet, so the page doesn't link it.

- Planned rule: `subscription-form.ts`, validation of email or webhook URL.
- Backend: `POST /subscriptions/create`, `verify`, `delete`.

## Search

The visitor types a domain or pastes a link and instantly learns whether Cóndor has it reported, which brand, since when and with what evidence. If it isn't there, it offers to report it.

Rules (`src/search/rules/`):

- `normalize-query.ts`: from what the user pasted (URL, SMS text, defanged domain) to normalized candidate domains (every one is tried in an SMS); also `defang`.
- `build-index.ts`: builds the static index from `condor-datos` records (one record per domain; a `false_positive` becomes `legitimate` and wins over any report, with no page of its own), looks it up by domain and subdomain, and checks that no indicator is clickable and no source uses a scheme other than `https`.
- `verdict-copy.ts`: which message to show per status (`reported`/`confirmed` → "Reported fraud", `down` → "Down", `legitimate` → "Legitimate", absent → "No reports", text with no domain → "We found no link").
- `field-labels.ts`: channel and requested data in plain Spanish, never the raw schema value.

Data: `src/search/data/sites.json` is a versioned snapshot generated by `pnpm sites:sync` from `condor-datos/exports/threats.json`. The workflow `.github/workflows/refresh-sites.yml` refreshes it daily and opens a PR.

In this scope, search and site pages use the static snapshot (static first, see [`adr/`](adr/)). The `POST /threats/get` client of `condor-backend` is reserved for live search.

## Cross-cutting rules

Carried over from the former `app/` READMEs.

- **Layout:** feature folders hold what changes together (components, services, rules). Import rules are enforced by lint, not just by docs. The design system (`src/ds/`) imports nothing from the project; utilities in shared code are pure and each has a `*.test.ts`. If a helper answers a business question, it belongs in its feature.
- **Design system:** visual components with no business logic. Colors, type, spacing and animation are tokens in `@theme` (Tailwind v4); never a hex color in a component. Logo palette: graphite (`#151517`-`#2B2B2E`), condor red (`#C21F26`-`#F59792`), cream (`#F4E9E6`). Surfaces, not borders: no border + shadow cards; no all-caps table headers. System fonts, no Google Fonts. Accessible: AA contrast, visible focus, fully usable by keyboard and screen reader. A defanged-URL component always shows a reported site as `hxxps://…[.]…` and **never** renders an `<a href>` to the malicious site (WS-5). See [`DESIGN.md`](../DESIGN.md).
- **Backend client:** typed client of `condor-backend`, one file per context (`threats`, `ingestion`, `subscriptions`), with request/response types from the backend contract. A single base URL from configuration. Backend errors are shown as they arrive (already translated). Never send visitor data the form didn't ask for.
- **i18n:** `src/i18n/es.ts` is the single source: neutral, clear Spanish for someone who knows nothing about tech. No visible text written directly in a component.
