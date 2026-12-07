# `features/report` · Reportar un sitio

Formulario mínimo: el enlace sospechoso, cómo le llegó (SMS, WhatsApp, correo, redes) y, opcional, una captura. Sin cuenta ni datos personales.

## Reglas planeadas (`rules/`)

- `report-form.ts`: validación del formulario (Zod).
- `defang.ts`: muestra al usuario la URL desactivada para que no la abra por error.

## Habla con

`POST /ingestion/community` (con captcha).
