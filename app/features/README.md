# `app/features`

Una carpeta por funcionalidad, con todo lo que cambia junto:

```
features/<feature>/
  components/   # Vue components of this feature only
  services/     # calls to api/, state of this feature
  rules/        # pure .ts rules with *.spec.ts next to them
```

Algo sube a `ds/` o `lib/` solo si dos funcionalidades lo necesitan **y** cambian por la misma razón.

| Funcionalidad | Qué resuelve |
|---|---|
| [`downloads`](downloads/) | Descargas |
| [`search`](search/) | Buscador de sitios |
| [`report`](report/) | Reportar un sitio |
| [`appeal`](appeal/) | Apelar un bloqueo |
| [`subscriptions`](subscriptions/) | Empresas: alertas de su marca |
| [`open-data`](open-data/) | Datos abiertos |
