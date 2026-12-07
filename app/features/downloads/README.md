# `features/downloads` · Descargas

Detecta el sistema del visitante y ofrece el instalador correcto: Play Store / APK firmado, MSI de Windows y, después, iOS, macOS y Linux. Muestra versión, fecha y hash SHA-256 de cada archivo.

## Reglas planeadas (`rules/`)

- `detect-platform.ts`: qué instalador sugerir según el navegador.
- `releases.ts`: lee las versiones publicadas en GitHub Releases de `condor-apps` y `condor-desktop`.

## Habla con

GitHub Releases (lectura pública), en tiempo de compilación.
