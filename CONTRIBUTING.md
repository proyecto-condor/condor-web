# Project rules

Thank you for joining **Proyecto Cóndor**. We are a group of people building something that will run on the phones of people who trust us without even knowing we exist. These rules exist so we deserve that trust.

> If a rule gets in your way or makes no sense, open an issue and let's discuss it. What isn't allowed is skipping it.

---

## 🧭 The golden rules

1. **The user's browsing is sacred.** No change may send browsing history, visited URLs, location or personal data off the device. The only thing that may be reported, anonymously, is the domain that was blocked.
2. **Invisible first.** Cóndor is installed and forgotten. Every new screen, button, notification or permission must justify why the user can't live without it.
3. **Focus: phishing and malware.** No disinformation, parental control, ad blocking or "while we're at it". If it doesn't protect someone from being robbed, it doesn't go in (for now).
4. **Open data, with evidence.** Every domain we block has a public source, date and evidence. Blocking a legitimate business by mistake is serious: false positives are handled first.
5. **Lightweight.** We think of a low-end Android with little battery and prepaid data. Every MB of RAM, every CPU cycle and every dependency counts.

---

## 🛠️ How we work

### 1. Everything starts with an issue

- Before writing code, **search for or open an issue** and ask to be assigned.
- One issue = one concrete task, with a definition of "done".
- If you go more than a week without progress, comment: releasing a task is also a way to help.

### 2. Branches

- `main` is protected: **nobody pushes directly**. The only exception is the project maintainer ([@judare](https://github.com/judare)).
- Create your branch from `main` with a clear prefix:

| Prefix      | Used for                                 |
| ----------- | ---------------------------------------- |
| `feat/`     | New functionality                        |
| `fix/`      | Bug fix                                  |
| `docs/`     | Documentation                            |
| `refactor/` | Internal changes with no behavior change |
| `chore/`    | Dependencies, CI, configuration          |

Example: `feat/12-android-dns-filter`

### 3. Commits

[Conventional Commits](https://www.conventionalcommits.org/) format, in the imperative:

```
feat: add local DNS filter on Android
fix: stop blocking legitimate subdomains
docs: explain the reporting flow
```

Small commits that make sense on their own. No `wip`, `changes` or `misc fixes` in `main`.

### 4. Pull requests

- **Small.** A PR that can be reviewed in 15 minutes gets approved today; one with 2,000 lines never does.
- Link the issue in the description: `Closes #12`.
- Explain **what** changes, **why** and **how you tested it**.
- At least **1 approval** from [`@proyecto-condor/aprobadores`](https://github.com/orgs/proyecto-condor/teams/aprobadores) is required (see `CODEOWNERS`). The author doesn't count. The only exception: [@judare](https://github.com/judare), as maintainer, may merge without approval.
- CI must be green. No exceptions.
- PRs are merged with **squash merge**; the PR title becomes the commit message, so write it in Conventional Commits format.
- Reviewing is as valuable as coding: if you have time, review someone else's PR.

### 5. Language

Everything is in English except what the visitor reads on the website.

| What                                                                                              | Language |
| ------------------------------------------------------------------------------------------------- | -------- |
| Code, identifiers, comments, commits, branches, PR titles, issues, PR descriptions, documentation | English  |
| Text shown to visitors on the site (`src/i18n/es.ts`)                                             | Spanish  |

The full rules for writing code (design, errors, tests, comments) are in [`CLAUDE.md`](CLAUDE.md), and the visual rules are in [`DESIGN.md`](DESIGN.md). They apply equally to people and AI agents.

### 6. Working on this repo (`condor-web`)

Prerequisites: Node and pnpm.

| Command                       | What it does                                     |
| ----------------------------- | ------------------------------------------------ |
| `pnpm dev`                    | Dev server                                       |
| `pnpm lint`                   | oxlint                                           |
| `pnpm fmt` / `pnpm fmt:check` | Format / check formatting (oxfmt)                |
| `pnpm typecheck`              | TypeScript                                       |
| `pnpm test`                   | Vitest                                           |
| `pnpm build`                  | Client build, SSR build and prerender to `dist/` |

Before opening a PR: `pnpm fmt:check && pnpm lint && pnpm typecheck && pnpm test`.

---

## 🦀 Technical standards

### Rust (apps and desktop)

- `cargo fmt` with no diffs and `cargo clippy -- -D warnings` clean.
- Tests for all new logic (`cargo test`).
- `unsafe` only with a `// SAFETY:` comment explaining why it is correct, and with explicit approval in review.
- Minimal dependencies. Every new crate is justified in the PR and passes `cargo audit` / `cargo deny`.

### Backend (hexagonal architecture)

- **The domain knows nothing about infrastructure.** No databases, HTTP or external providers inside the core.
- Everything external comes in through a **port** (interface) and is implemented in an **adapter**.
- Every use case can be tested without network or database.

### Web (this repo)

- TypeScript strict, React 19, Tailwind v4 tokens (no hard-coded colors), no visible text outside `src/i18n/es.ts`.
- Business rules are pure functions in `rules/` folders, each with a `*.test.ts` next to it.

### Always

- **Zero secrets in the repository**: keys, tokens, passwords, server IPs. Use environment variables. If you pushed one by mistake, tell us immediately: it gets rotated, deleting it is not enough.
- No analytics, advertising or third-party tracking SDKs. Ever.
- Every server process starts with its own name (`condor-api`, `condor-worker`...), never a generic one.

---

## 🧪 Threat data

How we handle malicious URLs and files in issues, PRs, tests and the database:

- **Defang URLs** when you write them so nobody clicks by mistake:
  `hxxps://pagos-acueducto-bogota[.]com/login`
- **Never upload malware binaries** to the repository or as an attachment. Only their `SHA-256` hash.
- Every database entry carries: domain or URL, type (`phishing` / `malware`), impersonated brand, source, detection date and evidence (screenshot, hash or record).
- Was a legitimate site blocked? Open an issue labeled `falso-positivo` (false positive). It takes priority over everything else.
- The threat database lives in [`condor-datos`](https://github.com/proyecto-condor/condor-datos): schema, cases and how to contribute a new one.

---

## 🚫 What we don't accept

- Features outside the scope (see the README).
- Telemetry, analytics or any sending of user data other than the anonymous report of a blocked domain.
- Interfaces, settings or notifications "just in case".
- Code copied without a license compatible with MIT.
- Large changes without a previously discussed issue.

---

## 🤝 Community

- Respect, always. Criticize the code, not the person.
- Zero tolerance for harassment, discrimination or personal attacks.
- People here have all levels of experience: "basic" questions are welcome.
- Maintainers may edit, close or lock anything that breaks these rules.

---

## 🔐 Found a vulnerability?

Do not open a public issue. Follow [SECURITY.md](SECURITY.md).

By contributing, you agree that your contribution is published under the [MIT license](LICENSE).
