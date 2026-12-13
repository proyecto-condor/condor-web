# 0003 · Installers from GitHub Releases

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

A tampered installer would be the worst possible attack on Cóndor. Users need a single, verifiable source.

## Decision

Binaries are published, signed, in the GitHub Releases of `condor-apps` and `condor-desktop`. `condor-web` only links to them and shows version and SHA-256; it never hosts binaries of its own.

## Consequences

- The build reads the latest stable releases and validates uploaded APK/MSI assets, including their GitHub SHA-256 digests. `/downloads` shows version, date, size and hash. No release means coming soon; invalid metadata fails the build. Digests do not replace publisher code signing.
- Android will also be offered through the Play Store once the official listing exists; do not fabricate a store URL.
