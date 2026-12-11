# 0006 · Talkia's design language

- **Status:** Accepted
- **Date:** 2026-12-10

## Context

The audience is non-technical people on low-end phones. The site must feel calm and trustworthy, and look like the rest of our products.

## Decision

The site follows [`DESIGN.md`](../../DESIGN.md), adapted from Talkia's: a quiet document, hairlines instead of boxes, ink and grays, color only with meaning, Apple-like motion, the DS components copied from Talkia (`ds/`).

The home is the exception with its own voice: one screen, no scroll, a serif headline where the impersonated brand's real mark plays a letter, stamped out, white pills, and the phone where Cóndor stops a fake SMS. Little on screen, all of it moving.

## Consequences

- New pages copy an existing one before inventing a pattern.
- Real marks of impersonated brands appear only on the home, to name them (`public/impersonated/`, sources in its README).
