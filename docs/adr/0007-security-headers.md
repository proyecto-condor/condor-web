# ADR 0007 · Security headers in one file

- **Status:** Accepted
- **Date:** 2026-12-12

## Context

The spec asks for a strict CSP and no external resources except the captcha. The site is static files and the host is not chosen yet, so there is no server configuration to put the headers in.

## Decision

`security-headers.json` lists the headers every response must carry. `vite preview` sends them, so the end-to-end tests run every page under the real policy. Whoever hosts the site sends the same list.

- Only the site's own scripts, styles, images and requests. `style` attributes are allowed (`style-src-attr`): the animations' delays are written that way in the prerendered HTML.
- HSTS without `includeSubDomains` or `preload`: both are hard to undo while the domain's other subdomains are unknown.

## Rejected alternatives

- A provider's header file (`_headers`, Caddy): it would pick the host before the team does.
- A `<meta>` CSP: it can't carry HSTS or `frame-ancestors`.

## Consequences

- A new external origin (the captcha) is added here, or the browser blocks it.
- Choosing a host includes wiring this file into it and checking the headers in production.
