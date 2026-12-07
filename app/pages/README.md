# `app/pages`

Rutas planeadas (URLs en español, cortas y fáciles de dictar por teléfono):

| Ruta | Página | Funcionalidad |
|---|---|---|
| `/` | Inicio: qué es Cóndor en 10 segundos y botón de descarga | `downloads` |
| `/descargar` | Todos los instaladores, versiones y hashes | `downloads` |
| `/buscar` | Buscador de sitios | `search` |
| `/sitio/[dominio]` | Ficha pública de un sitio reportado (indexable) | `search` |
| `/reportar` | Reportar un sitio sospechoso | `report` |
| `/apelar` | Apelar un bloqueo | `appeal` |
| `/empresas` | Alertas para marcas y proveedores | `subscriptions` |
| `/datos` | Datos abiertos | `open-data` |
| `/como-funciona` | Cómo protege Cóndor, sin jerga | contenido |
| `/aprende` | Guías: cómo reconocer un fraude | contenido |
| `/privacidad` | Qué datos salen (casi ninguno) y por qué | contenido |

Una página no tiene lógica: si aparece un `if` de negocio, va en su `feature`.
