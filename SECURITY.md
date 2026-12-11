# Security policy

Cóndor protects people who know nothing about cybersecurity. A flaw on our side doesn't only affect us: it can expose the people who trust the app. That is why we take every report seriously.

## 🔐 How to report a vulnerability

**Do not open a public issue, and do not mention it in a PR or on social media.**

Report it privately through GitHub:

👉 **[Report a vulnerability](https://github.com/proyecto-condor/condor-web/security/advisories/new)**
(**Security** tab → **Report a vulnerability**)

If you can, include:

- Which component is affected (Android app, iOS, desktop, backend, database, website).
- Steps to reproduce it and the impact you imagine.
- The version, commit or date when you saw it.
- A minimal proof of concept. **No real malware**: use `SHA-256` hashes and defanged URLs (`hxxps://example[.]com`).

## ⏱️ What to expect

| Stage                              | Timeline                             |
| ---------------------------------- | ------------------------------------ |
| We confirm we received your report | 72 hours                             |
| Initial assessment and severity    | 7 days                               |
| Fix for critical flaws             | As soon as possible, 30 days at most |
| Coordinated public disclosure      | Up to 90 days, agreed with you       |

We work in our free time: if something takes longer, we will tell you. We will keep you updated in the same report.

## 🎯 What matters most to us

Given the nature of the project, these flaws are **top priority**:

- **Privacy leak**: any way for browsing history, visited URLs or user data to leave the device.
- **List poisoning**: getting Cóndor to block legitimate sites or stop blocking malicious ones.
- **Fake updates**: spoofing the threat list or an app binary.
- **On-device escalation**: using Cóndor's network permissions (local VPN, DNS filter, network extension) for anything other than blocking threats.
- **Abuse of the reporting system**: using Cóndor to send false reports against companies, providers or authorities.
- **Infrastructure compromise**: servers, CI, signing keys or credentials.

## ✅ Good-faith research

If you research in good faith and follow this policy, we will not take action against you and we will thank you publicly (if you want). In return, we ask that you:

- Don't access, modify or delete other people's data.
- Don't run denial-of-service attacks or tests that degrade the service.
- Don't use social engineering against the team, partners or users.
- Test only against your own accounts, devices or a local environment.
- Give us a reasonable time to fix the issue before publishing.

## ℹ️ This is not a Cóndor vulnerability

| Case                                                      | Where it goes                                                                                                                  |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| You found a **phishing site** or a **malicious download** | [Public issue](https://github.com/proyecto-condor/condor-web/issues/new) with the URL defanged                                 |
| A **legitimate site** was blocked                         | Issue labeled `falso-positivo` (false positive)                                                                                |
| You were **scammed**                                      | Report it to your country's authority (in Colombia, the Fiscalía or the Police's CAI Virtual) and contact your bank right away |

## 🏅 Recognition

We have no cash bounty program: nobody makes money from this project. We do credit people who report responsibly in the release notes of the version that fixes the flaw.

## 📦 Supported versions

The project is in the design stage and there are no published releases yet. Until then, only the `main` branch is supported.
