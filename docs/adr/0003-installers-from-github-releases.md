# 0003 · Installers from GitHub Releases

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

A tampered installer would be the worst possible attack on Cóndor. Users need a single, verifiable source.

## Decision

Binaries are published, signed, in the GitHub Releases of `condor-apps` and `condor-desktop`. `condor-web` only links to them and shows version and SHA-256; it never hosts binaries of its own.

## Consequences

- The download links point at the releases pages (`shared/paths.ts` › `LINKS`); when releases exist, the build reads them to show version and hash.
- Android is also offered through the Play Store.
