---
name: react-guide
description: Crea y revisa componentes React 19 con TypeScript, custom hooks, contextos seguros y estado inmutable. Úsalo al crear o refactorizar componentes, hooks, providers o lógica de UI de cliente en proyectos React.
---

# React 19 + TypeScript

Las normas están en la regla `react-standards` (se activa al trabajar con `.tsx`). Este skill aporta plantillas y comandos.

## Plantillas
[`resources/plantillas.md`](./resources/plantillas.md): componente con props tipadas, custom hook y contexto seguro (Provider + hook que valida). Léelas solo al scaffoldear.

## Comprobación antes de cerrar
Si la lógica compleja vive en un custom hook, el estado es inmutable, no hay `useEffect` para datos derivados, los contextos validan su Provider y las listas usan `key` estable: la regla `react-standards` cubre cada punto.

## Verificación (PowerShell)
```powershell
npx tsc --noEmit    # tipos
npm run lint        # accesibilidad y reglas de hooks
npx vitest run      # tests de componentes
npm run build       # build de producción con Vite
```

## Referencia extensa
[`references/react-guide.md`](./references/react-guide.md): arquitectura, ecosistema y conceptos clave. No la cargues entera; localiza la sección con `Select-String -Pattern '^## '`.
