---
trigger: model_decision
description: "Aplica al cambiar contratos de API, comandos, variables de entorno o estructura de carpetas, y al registrar la bitácora de sesión en BITACORA.md."
---

# Documentación y Bitácora

## Sincronización (anti doc-rot)
Si un cambio altera contratos de API, comandos de ejecución, variables de entorno o estructura de carpetas, actualiza en el mismo commit `.env.example`, `README.md` y la documentación afectada.

## BITACORA.md
* Cada proyecto derivado mantiene `BITACORA.md` en la raíz.
* Al cerrar cada sesión añade una entrada: fecha, objetivo, decisiones técnicas clave (el porqué) y pendiente. Máximo diez líneas.
* Conserva detalladas las últimas diez entradas; resume las anteriores en una sección "Historial resumido".
