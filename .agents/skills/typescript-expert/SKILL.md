---
name: typescript-expert
description: Escribe, refactoriza y verifica TypeScript 5.x estricto: configura tsconfig, modela tipos de dominio, valida datos externos con Zod y maneja errores con Result. Úsalo al crear utilidades o módulos TypeScript, configurar tsconfig o eliminar any y aserciones inseguras.
---

# TypeScript Expert

Las normas están en la regla `typescript-standards` (se activa al trabajar con `.ts`). Este skill aporta recetas, configuración y comandos.

## tsconfig
Parte de la plantilla que corresponda y no añadas flags que `strict` ya activa:
* Node / librerías: [`resources/tsconfig.node.json`](./resources/tsconfig.node.json) (`NodeNext`).
* Frontend con Vite: [`resources/tsconfig.vite.json`](./resources/tsconfig.vite.json) (`bundler`, `react-jsx`).

## Recetas
Plantillas de código en [`resources/recetas.md`](./resources/recetas.md): validación con `unknown` + Zod, uniones discriminadas, `Result<T, E>` y enums con `as const`. Léelas solo cuando vayas a aplicarlas.

## Verificación (PowerShell)
```powershell
npx tsc --noEmit        # tipos sin emitir JS
npx vitest run          # tests unitarios
npx tsx src/index.ts    # ejecución directa de un script
```

## Referencia extensa
[`references/typescript-guide.md`](./references/typescript-guide.md): patrones, ecosistema y anti-patrones. No la cargues entera; localiza la sección con `Select-String -Pattern '^## '`.
