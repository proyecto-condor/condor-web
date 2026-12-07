# 0003 · Instaladores desde GitHub Releases

- **Estado:** Propuesta
- **Fecha:** 2026-12-07

## Contexto

Un instalador alterado sería el peor ataque posible contra Cóndor. Los usuarios necesitan una fuente única y verificable.

## Decisión

Los binarios se publican en GitHub Releases de `condor-apps` y `condor-desktop`, firmados. `condor-web` solo los enlaza y muestra versión y SHA-256; nunca aloja binarios propios.

## Consecuencias

- La página de descargas se actualiza al compilar, leyendo las releases.
- Android también se ofrece por Play Store.
