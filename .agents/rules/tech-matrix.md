---
trigger: model_decision
description: "Consulta al elegir versiones de runtimes, lenguajes o frameworks, o al evaluar si una librería está permitida (Node, TypeScript, React, Next.js, Tailwind CSS)."
---

# Matriz Tecnológica (línea base 2026)

| Tecnología | Versión | Directriz |
| :--- | :--- | :--- |
| Node.js | 22.x / 24.x LTS | ESM nativo y APIs nativas (`node:test`, `fetch`, `node:fs/promises`). |
| TypeScript | 5.x+ | `"strict": true` y `verbatimModuleSyntax` en módulos nuevos. |
| React | 19.x | Componentes funcionales con tipado estricto; sin `React.FC`. |
| Next.js | 16.x | App Router con `output: "export"`, `trailingSlash: true` e `images.unoptimized: true`. |
| Tailwind CSS | 4.x | Motor CSS-first vía `@tailwindcss/postcss` y `@theme` en `src/app/globals.css`. |

## Prohibido
* Fechas: `moment.js`. Usa `Intl`/`Temporal`, o `date-fns`/`dayjs` si es imprescindible.
* HTTP: `request` o `axios` innecesario; usa `fetch` nativo.
* CommonJS (`require`, `module.exports`) en código TypeScript/ESM del proyecto.
