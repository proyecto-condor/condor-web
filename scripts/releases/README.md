# Release synchronization

Fetch public release metadata at build time without credentials or browser requests.
Run `pnpm releases:sync` explicitly, or `pnpm build` (which runs it first).
`pnpm build:offline` uses the existing catalog for deterministic fixture tests.
No installer binaries are downloaded or hosted here.
