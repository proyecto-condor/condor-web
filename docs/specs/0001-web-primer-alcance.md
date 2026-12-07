# Spec 0001 · `condor-web` · Primer alcance

> **Estado:** borrador · **Arquitectura:** [architecture.md](../architecture.md) · **Contrato:** [spec del backend](https://github.com/proyecto-condor/condor-backend/blob/main/docs/specs/0001-backend-primer-alcance.md) · **Datos:** [condor-datos](https://github.com/proyecto-condor/condor-datos)

## 1. Objetivo

Un sitio que, en menos de 10 segundos, le explique a cualquier persona qué es Cóndor y le permita: instalarlo, saber si un enlace es fraude, reportarlo y, si es una empresa, recibir alertas de su marca.

## 2. Fuera de alcance

Cuentas de usuario, paneles personales, foros, blog de noticias, venta de nada, analítica de terceros.

## 3. Requisitos

### 3.1 Descargas (`downloads`)

| ID | Requisito |
|---|---|
| WD-1 | El inicio detecta el sistema y muestra **un** botón principal con el instalador correcto (Android primero; Windows). |
| WD-2 | `/descargar` lista todos los instaladores con versión, fecha, tamaño y SHA-256, leídos de GitHub Releases al compilar. |
| WD-3 | Instrucciones de instalación de 3 pasos con capturas, para Android (Play Store y APK) y Windows. |
| WD-4 | Plataformas aún no disponibles (iOS, macOS, Linux) se muestran como "próximamente", sin enlaces rotos. |

### 3.2 Buscador (`search`)

| ID | Requisito |
|---|---|
| WS-1 | Un campo que acepta dominio, URL o texto pegado de un SMS; extrae y normaliza el dominio. |
| WS-2 | Resultado claro: **Fraude reportado** (marca, desde cuándo, cómo llega, qué pide, fuente), **Caído**, **Legítimo (falso positivo corregido)** o **Sin reportes** (con aviso de que eso no garantiza que sea seguro). |
| WS-3 | Si no hay reportes, botón directo a reportar con el enlace ya cargado. |
| WS-4 | Ficha pública `/sitio/[dominio]`, estática e indexable, para cada sitio de `condor-datos`. |
| WS-5 | Nunca se muestra un enlace clicable al sitio malicioso. |

### 3.3 Reportar (`report`)

| ID | Requisito |
|---|---|
| WR-1 | Formulario: enlace, canal (SMS, WhatsApp, correo, redes, anuncio, otro), captura opcional. Sin nombre, correo ni teléfono obligatorios. |
| WR-2 | Captcha respetuoso de la privacidad y límite por IP en el backend. |
| WR-3 | Confirmación con lo que pasa después y enlace a la ficha cuando se confirme. |
| WR-4 | Avisa que si ya entregó datos, llame a su banco y denuncie (enlaces oficiales por país). |

### 3.4 Apelar (`appeal`)

| ID | Requisito |
|---|---|
| WA-1 | Formulario para dueños de sitios bloqueados por error, con prueba de propiedad (registro DNS TXT o archivo en el sitio). |
| WA-2 | Estado de la apelación consultable con un código. Meta de respuesta < 24 h. |

### 3.5 Empresas (`subscriptions`)

| ID | Requisito |
|---|---|
| WE-1 | `/empresas`: qué ofrece Cóndor a marcas y proveedores, gratis. |
| WE-2 | Suscribirse a una marca por correo o webhook, con verificación. |
| WE-3 | Enlaces a los datos abiertos y al feed JSON por marca. |

### 3.6 Contenido

| ID | Requisito |
|---|---|
| WC-1 | `/como-funciona` sin jerga técnica. |
| WC-2 | `/aprende`: al menos 5 guías cortas (SMS falso, link de pago falso, subsidio falso, app falsa, llamada falsa), con ejemplos reales de `condor-datos`. |
| WC-3 | `/privacidad` en lenguaje simple: qué sale del teléfono y qué no. |

## 4. Requisitos no funcionales

| Tema | Meta |
|---|---|
| Rendimiento | Inicio < 100 KB transferidos y < 2 s en 3G; Lighthouse ≥ 95 en móvil. |
| Accesibilidad | WCAG 2.1 AA; usable con teclado y lector de pantalla. |
| Privacidad | Sin cookies de rastreo ni scripts de terceros. |
| Seguridad | CSP estricta, sin recursos externos salvo el captcha. |
| SEO | Fichas de sitios indexables con datos estructurados. |

## 5. Criterios de aceptación

1. Desde un Android, el inicio ofrece el instalador de Android en el primer pantallazo.
2. Pegar el texto de un SMS con `pagos-emcali.st` muestra "Fraude reportado" con marca y fuente.
3. Un reporte llega a `POST /ingestion/community` sin datos personales.
4. Una apelación genera un código y se puede consultar su estado.
5. Lighthouse móvil ≥ 95 en inicio, buscador y una ficha.

## 6. Hitos

| Hito | Entregable |
|---|---|
| M1 · Base | Nuxt, sistema de diseño, CI, despliegue y página de inicio. |
| M2 · Proteger | Descargas y guías de instalación. |
| M3 · Consultar | Buscador y fichas desde `condor-datos` (estático primero, backend después). |
| M4 · Participar | Reportar, apelar y empresas, conectados al backend. |

## 7. Preguntas abiertas

1. Dominio del sitio (`condor.co`, `proyectocondor.org`…).
2. Proveedor de captcha que respete la privacidad.
3. Dónde se aloja (estático en CDN + servidor pequeño en el servidor del proyecto).
