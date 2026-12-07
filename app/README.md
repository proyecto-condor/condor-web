# `app`

El sitio, en Nuxt (Vue + TypeScript). Organizado por **funcionalidad**: lo que cambia junto vive junto.

| Carpeta | Qué va | Puede importar |
|---|---|---|
| [`pages/`](pages/) | Una página por ruta. Solo arma la vista con componentes de `features/` y `ds/`. | `features`, `ds`, `lib` |
| [`features/`](features/) | Una carpeta por funcionalidad: componentes, servicios y reglas propias. | `ds`, `lib`, `api` |
| [`ds/`](ds/) | Sistema de diseño: componentes sin lógica del negocio. | Nada del proyecto |
| [`api/`](api/) | Cliente tipado del backend. | `lib` |
| [`lib/`](lib/) | Utilidades puras sin reglas de negocio. | Nada del proyecto |
| [`i18n/`](i18n/) | Textos. Cero textos visibles escritos directo en componentes. | — |

Las reglas de importación las hace cumplir el lint, no solo este README.
