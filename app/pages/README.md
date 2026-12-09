# `app/pages`

Rutas planeadas (URLs en español, cortas y fáciles de dictar por teléfono):

| Ruta | Página | Funcionalidad | Estado |
|---|---|---|---|
| `/` | Inicio: qué es Cóndor en 10 segundos y botón de descarga | `downloads` | base |
| `/descargar` | Todos los instaladores, versiones y hashes | `downloads` | planeada |
| `/buscar` | Buscador de sitios | `search` | implementada |
| `/sitio/[dominio]` | Ficha pública de un sitio reportado (indexable) | `search` | implementada |
| `/reportar` | Reportar un sitio sospechoso | `report` | puente a `condor-datos` |
| `/apelar` | Apelar un bloqueo | `appeal` | planeada |
| `/empresas` | Alertas para marcas y proveedores | `subscriptions` | planeada |
| `/datos` | Datos abiertos | `open-data` | planeada |
| `/como-funciona` | Cómo protege Cóndor, sin jerga | contenido | planeada |
| `/aprende` | Guías: cómo reconocer un fraude | contenido | planeada |
| `/privacidad` | Qué datos salen (casi ninguno) y por qué | contenido | planeada |

Una página no tiene lógica: si aparece un `if` de negocio, va en su `feature`.
