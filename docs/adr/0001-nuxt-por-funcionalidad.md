# 0001 · Nuxt, organizado por funcionalidad

- **Estado:** Propuesta
- **Fecha:** 2026-12-07

## Contexto

El sitio necesita páginas estáticas indexables (fichas de sitios, guías) y algunas interactivas (buscador, formularios). Buena parte del equipo trabaja a diario en Vue.

## Decisión

Nuxt con Vue 3 y TypeScript estricto, Tailwind v4 con tokens en `@theme`, organizado en `app/features/<feature>/` con sus componentes, servicios y reglas.

## Alternativas descartadas

- **Next.js**: igual de capaz, pero el equipo tiene más práctica en Vue.
- **Astro**: excelente para lo estático; agrega otro modelo mental para las partes interactivas.
- **SPA sin servidor**: las fichas no serían indexables.

## Consecuencias

- Generación estática para casi todo; servidor solo donde haga falta.
