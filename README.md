<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
    <img src=".github/assets/banner.png" width="830" alt="Proyecto Cóndor · condor-web: Revisa enlaces y reporta fraudes">
  </picture>
</p>

<p align="center">
  <b>A world without fraud.</b><br>
  Invisible, free protection against phishing and malware,<br>
  for the people nobody else protects.
</p>

<p align="center">
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-E4484A?style=flat-square">
  <img alt="Status: early development" src="https://img.shields.io/badge/status-early%20development-2B2B2E?style=flat-square">
  <img alt="Colombia and Ecuador" src="https://img.shields.io/badge/starting%20in-Colombia%20%C2%B7%20Ecuador-F59792?style=flat-square">
  <img alt="Built with Rust" src="https://img.shields.io/badge/built%20with-Rust-18181A?style=flat-square&logo=rust">
  <img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-2EA043?style=flat-square">
</p>

<p align="center">
  <a href="#project-status">Status</a> ·
  <a href="#why">Why</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#ecosystem">Ecosystem</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="#join-in">Join in</a>
</p>

---

## Project status

**As of 2026-12-13, Cóndor is in early development: the open threat data is published, the site is built, and the apps, the backend and the desktop client are not usable yet. `condor-web` has all of its first-scope pages built from public data, but is not deployed and has no installer to offer.**

**Works today (`condor-web`)**

- Home, search, one page per reported site, report, companies, how-it-works, privacy and guides pages, prerendered to static HTML ([architecture](docs/architecture.md), [routes](src/resolvePage.tsx)).
- Search accepts a domain, a link or pasted SMS text and answers from a snapshot of `condor-datos`: 368 sites and 71 brands ([`src/search/`](src/search/README.md), [`site-stats.json`](src/shared/data/site-stats.json)). A daily workflow refreshes it ([`refresh-sites.yml`](.github/workflows/refresh-sites.yml)).
- No clickable link to a malicious site anywhere; reported addresses are shown defanged (WS-5, covered by e2e).
- Downloads page and platform-aware device pills, fed from GitHub Releases at build time ([ADR 0003](docs/adr/0003-installers-from-github-releases.md)). Neither `condor-apps` nor `condor-desktop` has a release yet, so every platform shows "coming soon".
- Report page, per country (Colombia, Ecuador): it sends the report to the open data's issue form and tells people what to do if they already gave away data.
- Strict CSP and security headers ([ADR 0007](docs/adr/0007-security-headers.md)), WCAG AA contrast fixes, 75 unit tests and 23 end-to-end tests (Playwright + axe) in CI, which was green on `main` at the time of writing ([workflow](.github/workflows/ci.yml)).

**In progress**

- Home page weight and Lighthouse score are not yet within the spec's targets: [#11](https://github.com/proyecto-condor/condor-web/issues/11).
- Issues [#1](https://github.com/proyecto-condor/condor-web/issues/1), [#4](https://github.com/proyecto-condor/condor-web/issues/4), [#7](https://github.com/proyecto-condor/condor-web/issues/7) and [#8](https://github.com/proyecto-condor/condor-web/issues/8) are closed: their scope is delivered. No pull request is open.

**Not started / next**

- Deployment: the build can be served under `https://judare.com/condor/` (`pnpm build:judare`, nginx config in [`infra/`](infra/README.md)); a permanent host and domain are not chosen ([spec §7](docs/specs/0001-web-first-scope.md), [#2](https://github.com/proyecto-condor/condor-web/issues/2)).
- Appeal page (WA-1, WA-2) and the report form connected to the backend with captcha (WR-2, WR-3): [#5](https://github.com/proyecto-condor/condor-web/issues/5).
- Alert subscriptions for brands (WE-2) and the per-brand feed: [#6](https://github.com/proyecto-condor/condor-web/issues/6).
- Installation steps with real screenshots (WD-3), once there are installers.
- Requirement-by-requirement status: [docs/features.md](docs/features.md#requirement-status-as-of-2026-12-13).

**Try it today**

```sh
pnpm install
pnpm dev          # http://localhost:5173
pnpm test         # 88 unit tests
```

`pnpm build && pnpm test:e2e` runs the browser tests (needs `pnpm exec playwright install chromium`). `pnpm build:judare` builds the same site for `https://judare.com/condor/`: [deploy](infra/README.md#judarecomcondor). There is no public site and no installer yet.

**The five repositories**

| Repository                                                            | State as of 2026-12-13, from its GitHub                                                                                                             |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`condor-datos`](https://github.com/proyecto-condor/condor-datos)     | Published: release `v0.2.0` (368 sites); no open issues or pull requests.                                                                           |
| [`condor-web`](https://github.com/proyecto-condor/condor-web)         | This repository: see above.                                                                                                                         |
| [`condor-apps`](https://github.com/proyecto-condor/condor-apps)       | Rust workspace with crates for the domain, engine, DNS and FFI; last CI run passed; 6 open issues (Android app, engine, iOS prototype); no release. |
| [`condor-backend`](https://github.com/proyecto-condor/condor-backend) | Source skeleton (`boot`, `config`, `domain`, `infra`); 12 open issues (ingestion, analysis, distribution, reporting); no release.                   |
| [`condor-desktop`](https://github.com/proyecto-condor/condor-desktop) | Crate layout (resolver, service, block page, platform); 4 open issues; no release.                                                                  |

## 📸 Screenshots

<table>
  <tr>
    <td align="center"><img src=".github/assets/screenshots/home-desktop.png" width="600" alt="Home on a computer: the headline Un mundo sin fraude and a phone where Cóndor blocks a fake SMS"></td>
    <td align="center"><img src=".github/assets/screenshots/home-mobile.png" width="190" alt="Home on a phone"></td>
  </tr>
  <tr>
    <td align="center"><img src=".github/assets/screenshots/search-desktop.png" width="600" alt="Search: a pasted link reported as fraud"></td>
    <td align="center"><img src=".github/assets/screenshots/search-mobile.png" width="190" alt="Search on a phone"></td>
  </tr>
  <tr>
    <td align="center"><img src=".github/assets/screenshots/site-desktop.png" width="600" alt="A fraudulent site's page: what it impersonates, when it was seen and its public source"></td>
    <td align="center"><img src=".github/assets/screenshots/site-mobile.png" width="190" alt="A site's page on a phone"></td>
  </tr>
</table>

## 🌐 This repository: `condor-web`

The Cóndor website: where people protect themselves, check links and report fraud.

|               |                                                                                                                               |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Download**  | The right installer for your phone or computer, with a version and a verifiable hash.                                         |
| **Search**    | Paste a link or the text of an SMS and instantly learn whether it is a reported scam, which brand it imitates and since when. |
| **Report**    | A 30-second form, no account and no personal data.                                                                            |
| **Appeal**    | If your legitimate site was blocked, ask for a review.                                                                        |
| **Companies** | Get free alerts about scams that impersonate your brand.                                                                      |
| **Learn**     | Short guides to spot a scam before falling for it.                                                                            |

**Stack:** Vite + React 19 + TypeScript + Tailwind v4, prerendered to static HTML. Lint with oxlint, format with oxfmt, tests with Vitest, packages with pnpm. All user-facing text is Spanish (`src/i18n/es.ts`); code and docs are in English.

```sh
pnpm install
pnpm dev          # dev server
pnpm build        # Sync public release metadata, then client + SSR build + prerender to dist/
```

Done = `pnpm fmt:check && pnpm lint && pnpm typecheck && pnpm test`.

📚 **Documentation:** [architecture](docs/architecture.md) · [design rules](DESIGN.md) · [first-scope spec](docs/specs/) · [planned features](docs/features.md) · [decisions (ADR)](docs/adr/) · [code rules](CLAUDE.md)

<a id="why"></a>

## 🦅 Why it exists

Attacking has never been cheaper.

Today, an open-source tool paired with a language model takes a URL and works out on its own how to break it. Cloning a bank's website takes minutes. Registering a fake domain for the water utility, the power company or a digital wallet costs less than lunch, and the same day it is already arriving over WhatsApp.

It used to be that the time, effort and money an attack required were not worth it. **With AI, the math always favors the criminal.**

Companies have security teams, firewalls and insurance. Your mom doesn't. Neither do your grandfather, the corner shopkeeper or the teenager buying a first phone. They are the easiest targets, and they are the people we want to protect.

**Proyecto Cóndor is that: a group of people who want to reduce fraud.**

<p align="center">
  <i>The Andean condor is the national bird of Colombia and Ecuador.<br>It flies high, sees far and looks after its territory.</i>
</p>

<a id="how-it-works"></a>

## ✨ How it works

Cóndor acts on two fronts at once.

```mermaid
flowchart LR
    A["🌐 New domains<br/>and reports"] --> B["📥 Ingestion"]
    B --> C["🧠 AI analyzer"]
    C --> D[("🗂️ Open threat<br/>database")]
    D --> E["📱💻 Cóndor apps<br/>Android · iOS · PC"]
    D --> F["📣 Automatic reports<br/>brands · Cloudflare · Google · prosecutors"]
    E -. "blocked domain<br/>(anonymous)" .-> B
```

| 🛡️ **Direct shield**                                                   | 📣 **Indirect effect**                                                                           |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| A free app for Android, iOS and computers that runs in the background. | Every detected threat is reported automatically.                                                 |
| Blocks phishing pages before they load.                                | The impersonated brand is notified.                                                              |
| Blocks downloads of viruses, trojans and fake installers.              | Providers such as Cloudflare and Google are told, so they block it at the DNS and browser level. |
| Asks for nothing. Shows nothing. It just works.                        | A formal complaint is sent to the prosecutor's office.                                           |

**We don't need millions of users.** If only a few people have Cóndor installed, every site we block for them gets reported and ends up going down for everyone, with or without the app.

## 💎 Principles

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>👻 Invisible</h3>
      Install it and forget it. No buttons, no dashboards, no scary alerts. The best protection is the one you don't have to understand.
    </td>
    <td width="50%" valign="top">
      <h3>🎁 Free, forever</h3>
      No subscriptions, no "premium" tier, no ads. Nobody makes money from this.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>🔒 Your browsing is yours</h3>
      Checks happen on your device. Your history never leaves it; the only thing reported, anonymously, is the malicious domain that was blocked.
    </td>
    <td valign="top">
      <h3>📖 Open data</h3>
      Every blocked domain has public sources and evidence. Any internet provider, bank or company can use the database to protect their own people.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>🪶 Lightweight</h3>
      Built in Rust to spare battery, memory and data. Designed for the low-end phone, not the latest model.
    </td>
    <td valign="top">
      <h3>🎯 Focused</h3>
      Phishing and malware. Nothing else. Do one thing and do it very well.
    </td>
  </tr>
</table>

## 🎯 Scope

| ✅ What we do                                          | ❌ What we don't do (for now)           |
| ------------------------------------------------------ | --------------------------------------- |
| Block phishing sites                                   | Fact-check news or fight disinformation |
| Block URLs that download viruses, trojans or fake APKs | Be a full antivirus                     |
| Automatically report every threat                      | Parental control or ad blocking         |
| Publish the threat database, open and with evidence    | Sell data, subscriptions or advertising |
| Start in 🇨🇴 Colombia and 🇪🇨 Ecuador                    | Ask the user to do anything             |

<a id="ecosystem"></a>

## 🧩 The ecosystem

| Repository                                                            | What it contains                                                       |                     |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------- |
| [`condor-apps`](https://github.com/proyecto-condor/condor-apps)       | Mobile apps for Android and iOS                                        |                     |
| [`condor-desktop`](https://github.com/proyecto-condor/condor-desktop) | Desktop app for Windows, macOS and Linux                               |                     |
| [`condor-web`](https://github.com/proyecto-condor/condor-web)         | Website: downloads, fraudulent-site search, reports and companies      | 📍 **you are here** |
| [`condor-backend`](https://github.com/proyecto-condor/condor-backend) | Ingestion, AI analyzer, API and reporting system                       |                     |
| [`condor-datos`](https://github.com/proyecto-condor/condor-datos)     | The open threat database: every site with its company, date and source |                     |

<a id="roadmap"></a>

## 🗺️ Roadmap

Stage 0 is done: specifications, organization, repositories, rules and issues exist. Stage 3 has started with the site; the rest has open issues but nothing usable yet (see [Project status](#project-status)).

- [x] **Stage 0 · Foundations.** Technical specification, GitHub organization, repositories, rules and assigned issues.
- [ ] **Stage 1 · Ingestion.** Detect newly registered domains that impersonate brands and store them in a central repository.
- [ ] **Stage 2 · AI analyzer.** Visit each suspicious site and decide, with evidence, whether it is fraud or malware.
- [ ] **Stage 3 · Shield.** Android, iOS and desktop apps that block in the background, plus a site to download them and check links.
- [ ] **Stage 4 · Reports.** Automatic reports to brands, providers and authorities, and a public subscription so any company can receive alerts about its brand.
- [ ] **Stage 5 · Partners.** Companies, internet providers and agencies that integrate the open database.

<a id="join-in"></a>

## 🙌 Join in

- **🧑‍💻 Code.** Pick an issue labeled `bienvenida` (good first issue) and read the [project rules](CONTRIBUTING.md).
- **🔎 Report a fake site.** Open an issue in [`condor-datos`](https://github.com/proyecto-condor/condor-datos/issues/new/choose) with the URL defanged: `hxxps://sitio-falso[.]com`.
- **🏢 Is your company being impersonated?** Soon you will be able to subscribe to alerts for your brand. Until then, open an issue and we will contact you.
- **📢 Spread the word.** Tell someone. The next victim could be in your family.

## 🔐 Security

Found a vulnerability? Don't open a public issue: follow our [security policy](SECURITY.md).

## 📄 License

[MIT](LICENSE). Use it, improve it and share it.

---

<p align="center">
  <img src=".github/assets/logo.svg" width="96" alt="Cóndor"><br>
  <sub>Made in the Andes by people who believe in <b>a world without fraud</b>.</sub>
</p>
