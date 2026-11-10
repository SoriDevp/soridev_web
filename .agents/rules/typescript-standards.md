---
trigger: glob
globs: "**/*.ts, **/*.tsx, **/tsconfig*.json"
description: "Estándares de TypeScript: tipado estricto, validación en runtime y módulos."
---

# Estándares TypeScript

## Tipado
* `"strict": true` obligatorio.
* Prohibido `any`: usa `unknown` con type guards o esquemas de validación.
* Evita `as Tipo` y el operador `!`; si es inevitable, justifícalo en un comentario.
* Modela estados complejos con uniones discriminadas. Enums como objeto `as const`, no `enum`.
* Prefiere utilidades nativas (`Record`, `Pick`, `Omit`, `Readonly`) a interfaces duplicadas.

## Frontera en runtime
* Valida con Zod o Valibot todo dato externo: HTTP, variables de entorno, CLI y archivos.
* Prohibido tipar una respuesta externa solo con `as Tipo`.

## Módulos y errores
* `"verbatimModuleSyntax": true`; importa tipos con `import type { ... }`.
* Errores de dominio previsibles: `Result<T, E>`. Fallos inesperados y precondiciones: excepción (ver `clean-code`).
