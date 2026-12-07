# 0002 · Estático primero

- **Estado:** Propuesta
- **Fecha:** 2026-12-07

## Contexto

El público usa celulares de gama baja con datos prepago. Además, el sitio tiene que seguir funcionando aunque el backend esté caído.

## Decisión

Inicio, descargas, guías y fichas de sitios se generan estáticas en cada compilación (las fichas, desde `condor-datos`). Solo el buscador en vivo y los formularios hablan con el backend; si el backend no responde, el buscador usa el índice estático.

## Consecuencias

- Hay que recompilar al cambiar `condor-datos` (job diario o por evento).
