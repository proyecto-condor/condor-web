# `app/ds` · sistema de diseño

Componentes visuales sin lógica de negocio: botón, campo, tarjeta, aviso, tabla, insignia de estado, encabezado, pie.

- Colores, tipografía, espacios y animaciones como tokens en `@theme` (Tailwind v4). Nunca un color hex escrito en un componente.
- Paleta del logo: grafito (`#151517`–`#2B2B2E`), rojo cóndor (`#C21F26`–`#F59792`), crema (`#F4E9E6`).
- Superficies, no bordes: nada de tarjetas con borde + sombra. Encabezados de tabla sin mayúsculas sostenidas.
- Fuentes del sistema; sin Google Fonts.
- Accesible: contraste AA, foco visible, todo usable con teclado y lector de pantalla.
- `DefangedUrl`: muestra un sitio reportado siempre desactivado (`hxxps://…[.]…`) y **nunca** genera un `<a href>` al sitio malicioso (WS-5).
