# `features/search` · Buscador de sitios

El visitante escribe un dominio o pega un enlace y sabe al instante si Cóndor lo tiene reportado, de qué marca, desde cuándo y con qué evidencia. Si no está, le ofrece reportarlo.

## Reglas planeadas (`rules/`)

- `normalize-query.ts`: de lo que pegó el usuario (URL, texto con espacios, mayúsculas) a un dominio normalizado.
- `verdict-copy.ts`: qué mensaje mostrar según el estado (`confirmed`, `down`, `false_positive`, no encontrado).

## Habla con

`POST /threats/list`, `POST /threats/get` de `condor-backend`; datos de `condor-datos` como respaldo estático.
