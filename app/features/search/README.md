# `features/search` · Buscador de sitios

El visitante escribe un dominio o pega un enlace y sabe al instante si Cóndor lo tiene reportado, de qué marca, desde cuándo y con qué evidencia. Si no está, le ofrece reportarlo.

## Reglas (`rules/`)

- `normalize-query.ts`: de lo que pegó el usuario (URL, texto de un SMS, dominio desactivado) a los dominios candidatos, normalizados (en un SMS se prueban todos); también `defang`.
- `build-index.ts`: construye el índice estático desde los registros de `condor-datos` (un registro por dominio; un `false_positive` queda como `legitimate` y gana sobre cualquier reporte, sin ficha propia), lo busca por dominio y subdominio, y verifica que ningún indicador quede clicable ni que una fuente use otro esquema que `https`.
- `verdict-copy.ts`: qué mensaje mostrar según el estado (`reported`/`confirmed` → "Fraude reportado", `down` → "Caído", `legitimate` → "Legítimo", ausente → "Sin reportes", texto sin dominio → "No encontramos un enlace").
- `field-labels.ts`: canal y datos pedidos en español claro, nunca el valor crudo del esquema.

## Datos

- `data/sites.json`: snapshot versionado que genera `pnpm sites:sync` desde `condor-datos/exports/threats.json`. El workflow `.github/workflows/refresh-sites.yml` lo refresca cada día y abre un PR.

## Habla con

En este alcance el buscador y las fichas usan el snapshot estático ([ADR 0002](../../docs/adr/0002-estatico-primero.md)). El cliente `POST /threats/get` de `condor-backend` queda para el buscador en vivo.
