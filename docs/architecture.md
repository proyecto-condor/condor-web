# Arquitectura de `condor-web`

La cara pública de Cóndor: donde la gente descarga la protección, consulta si un sitio es fraude, lo reporta, y donde las empresas se suscriben a las alertas de su marca. Nuxt (Vue + TypeScript), organizado por funcionalidad ([ADR 0001](adr/0001-nuxt-por-funcionalidad.md)).

## Vista general

```mermaid
flowchart LR
    V[Visitante] --> WEB[condor-web]
    WEB -->|descargas| REL[GitHub Releases<br/>condor-apps · condor-desktop]
    WEB -->|buscar · ficha| BE[condor-backend<br/>threats]
    WEB -->|reportar| ING[condor-backend<br/>ingestion]
    WEB -->|apelar| AP[condor-backend<br/>threats/appeals]
    WEB -->|empresas| SU[condor-backend<br/>subscriptions]
    WEB -->|datos abiertos| DATOS[condor-datos]
```

## Estructura

```
app/pages/        one page per route, no business logic
app/features/     downloads, search, report, appeal, subscriptions, open-data
                  └─ components/, services/, rules/ (pure .ts + .spec.ts)
app/ds/           design system, no business logic
app/api/          typed client for condor-backend
app/lib/          pure utilities
app/i18n/         texts (es is the source)
content/          long texts in Markdown (guides, legal)
public/           static assets (no installers)
tests/e2e/        browser flows against a fake backend
infra/            deployment
```

## Decisiones clave

- **Rápido en un celular de gama baja con datos prepago.** Inicio, guías y fichas de sitios se generan estáticas; JavaScript mínimo ([ADR 0002](adr/0002-estatico-primero.md)).
- **Los instaladores se sirven desde GitHub Releases**, con versión y SHA-256 visibles ([ADR 0003](adr/0003-instaladores-desde-github-releases.md)).
- **Sin cookies de rastreo ni analítica de terceros.** Si hace falta medir, se cuentan visitas en el servidor, sin identificar a nadie.
- **Las fichas de sitios son indexables** (`/sitio/[dominio]`): quien busque en Google "¿es seguro pagos-emcali.st?" debe encontrar a Cóndor. Se generan en el build desde un snapshot versionado de `condor-datos` (`app/features/search/data/sites.json`); el workflow `refresh-sites` lo regenera cada día.
- **Nunca un enlace clicable a un sitio malicioso.** Toda URL reportada se muestra desactivada (`hxxps://…[.]st`), vía `DefangedUrl`; el único enlace externo de una ficha es a la fuente pública.

Las reglas para escribir código están en [`CLAUDE.md`](../CLAUDE.md).
