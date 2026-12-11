# Spec 0001 · `condor-web` · First scope

> **Status:** draft · **Architecture:** [architecture.md](../architecture.md) · **Contract:** [backend spec](https://github.com/proyecto-condor/condor-backend/blob/main/docs/specs/0001-backend-primer-alcance.md) · **Data:** [condor-datos](https://github.com/proyecto-condor/condor-datos)

## 1. Goal

A site that, in under 10 seconds, explains to anyone what Cóndor is and lets them: install it, find out whether a link is a scam, report it and, if they are a company, receive alerts about their brand.

## 2. Out of scope

User accounts, personal dashboards, forums, a news blog, selling anything, third-party analytics.

## 3. Requirements

Routes are in English; visitor-facing text is Spanish. See [features.md](../features.md) for the feature summaries.

### 3.1 Downloads (`downloads`)

| ID   | Requirement                                                                                                       |
| ---- | ----------------------------------------------------------------------------------------------------------------- |
| WD-1 | The home page detects the OS and shows **one** main button with the right installer (Android first; Windows).     |
| WD-2 | `/downloads` lists every installer with version, date, size and SHA-256, read from GitHub Releases at build time. |
| WD-3 | 3-step install instructions with screenshots, for Android (Play Store and APK) and Windows.                       |
| WD-4 | Platforms not yet available (iOS, macOS, Linux) show as "coming soon", with no broken links.                      |

### 3.2 Search (`search`)

| ID   | Requirement                                                                                                                                                                                                                     |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WS-1 | A field that accepts a domain, a URL or pasted SMS text; it extracts and normalizes the domain.                                                                                                                                 |
| WS-2 | A clear result: **Reported fraud** (brand, since when, how it arrives, what it asks for, source), **Down**, **Legitimate (false positive corrected)** or **No reports** (with a notice that this doesn't guarantee it is safe). |
| WS-3 | If there are no reports, a direct button to report it with the link already filled in.                                                                                                                                          |
| WS-4 | A public, static, indexable page `/site/<domain>` for every site in `condor-datos`.                                                                                                                                             |
| WS-5 | A clickable link to the malicious site is never shown.                                                                                                                                                                          |

### 3.3 Report (`report`)

| ID   | Requirement                                                                                                                     |
| ---- | ------------------------------------------------------------------------------------------------------------------------------- |
| WR-1 | Form: link, channel (SMS, WhatsApp, email, social, ad, other), optional screenshot. No required name, email or phone.           |
| WR-2 | Privacy-respecting captcha and a per-IP limit in the backend.                                                                   |
| WR-3 | A confirmation explaining what happens next, with a link to the site page once confirmed.                                       |
| WR-4 | A notice that if the user already handed over data, they should call their bank and file a report (official links per country). |

### 3.4 Appeal (`appeal`)

| ID   | Requirement                                                                                               |
| ---- | --------------------------------------------------------------------------------------------------------- |
| WA-1 | Form for owners of wrongly blocked sites, with proof of ownership (DNS TXT record or a file on the site). |
| WA-2 | Appeal status can be checked with a code. Response target < 24 h.                                         |

### 3.5 Companies (`subscriptions`)

| ID   | Requirement                                                      |
| ---- | ---------------------------------------------------------------- |
| WE-1 | `/companies`: what Cóndor offers brands and providers, for free. |
| WE-2 | Subscribe to a brand by email or webhook, with verification.     |
| WE-3 | Links to the open data and to the per-brand JSON feed.           |

### 3.6 Content

| ID   | Requirement                                                                                                                                 |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| WC-1 | `/how-it-works` with no technical jargon.                                                                                                   |
| WC-2 | `/learn`: at least 5 short guides (fake SMS, fake payment link, fake subsidy, fake app, fake call), with real examples from `condor-datos`. |
| WC-3 | `/privacy` in plain language: what leaves the phone and what doesn't.                                                                       |

## 4. Non-functional requirements

| Topic         | Target                                                                |
| ------------- | --------------------------------------------------------------------- |
| Performance   | Home < 100 KB transferred and < 2 s on 3G; Lighthouse ≥ 95 on mobile. |
| Accessibility | WCAG 2.1 AA; usable with keyboard and screen reader.                  |
| Privacy       | No tracking cookies or third-party scripts.                           |
| Security      | Strict CSP, no external resources except the captcha.                 |
| SEO           | Indexable site pages with structured data.                            |

## 5. Acceptance criteria

1. From an Android phone, the home page offers the Android installer on the first screen.
2. Pasting the text of an SMS containing `pagos-emcali.st` shows "Reported fraud" with brand and source.
3. A report reaches `POST /ingestion/community` with no personal data.
4. An appeal generates a code and its status can be checked.
5. Mobile Lighthouse ≥ 95 on the home page, search and a site page.

## 6. Milestones

| Milestone        | Deliverable                                                              |
| ---------------- | ------------------------------------------------------------------------ |
| M1 · Base        | Vite + React app, design system, CI, deployment and home page.           |
| M2 · Protect     | Downloads and install guides.                                            |
| M3 · Check       | Search and site pages from `condor-datos` (static first, backend later). |
| M4 · Participate | Report, appeal and companies, connected to the backend.                  |

## 7. Open questions

1. Site domain (`condor.co`, `proyectocondor.org`...).
2. Privacy-respecting captcha provider.
3. Where it is hosted (static on a CDN + a small server on the project's server).
