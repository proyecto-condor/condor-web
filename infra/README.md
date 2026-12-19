# `infra`

Site deployment: static prerendering wherever possible (home, guides, site pages) and a server only for what needs one. Server process name: `condor-web`. No credentials here.

## Base path

The build is served at the root (`/`) by default. `SITE_BASE` (Vite's `base`, starts and ends with `/`) serves it under a sub-path instead; every internal link and `public/` file goes through `src/shared/base.ts`. `SITE_URL` (the public address with that base, no trailing slash) adds `<link rel="canonical">` and `og:url` to every page; the build fails if it doesn't match `SITE_BASE`.

## judare.com/condor

```sh
GITHUB_TOKEN=… pnpm build:judare   # SITE_BASE=/condor/ SITE_URL=https://judare.com/condor pnpm build
rsync -a --delete dist/ <server>:/var/www/condor/web/
```

`GITHUB_TOKEN` is optional: it only lifts the anonymous rate limit of the releases sync. On the server, include [`nginx/condor-web.conf`](nginx/condor-web.conf) inside the `judare.com` `server {}` block and reload nginx (`nginx -t && systemctl reload nginx`). It:

- serves `/condor/<route>` and `/condor/<route>/` from `<route>/index.html` without a redirect, and `/condor` redirects to `/condor/`;
- answers unknown addresses with `404.html` and status 404;
- caches `/condor/assets/` (hashed names) for a year as `immutable`; pages and `public/` files are `no-cache` (revalidated by ETag);
- sends `security-headers.json` (a test keeps both in sync). nginx `gzip` should cover `text/css application/javascript application/json image/svg+xml`.

The backend's `location ^~ /condor/api/` is longer, so nginx picks it before this one. The site makes no backend call today: reports go to the open data's issue template.

## Automatic deploy

`.github/workflows/deploy.yml` deploys `main` to the OVH server every time CI passes on a push to `main`, and can be run by hand (Actions › Deploy › Run workflow).

- GitHub connects over SSH as `fosebad` with a key that can only run `/usr/local/bin/condor-deploy web` (a forced command in `authorized_keys`, no shell, no forwarding). The script pulls `main`, builds and publishes `dist/` to `/var/www/condor/web/`. One deploy at a time (`flock`).
- Repo secrets: `DEPLOY_SSH_KEY` (private key), `DEPLOY_KNOWN_HOSTS` (the server's ed25519 host key), `DEPLOY_HOST`, `DEPLOY_USER`.
- To revoke it, delete the `github-actions-condor-deploy` line from `/home/fosebad/.ssh/authorized_keys` on the server.
