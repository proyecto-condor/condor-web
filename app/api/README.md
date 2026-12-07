# `app/api`

Cliente tipado de `condor-backend`. Un archivo por contexto (`threats.ts`, `ingestion.ts`, `subscriptions.ts`), con los tipos de request/response del contrato del backend.

- Una sola URL base, desde configuración.
- Los errores del backend se muestran tal como llegan (ya vienen traducidos).
- Nunca se envían datos del visitante que el formulario no pidió.
