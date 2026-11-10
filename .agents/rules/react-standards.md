---
trigger: glob
globs: "**/*.tsx, **/*.jsx"
description: "Estándares de React 19 con TypeScript: componentes, props, estado, efectos, contexto, listas y accesibilidad."
---

# Estándares React 19 + TypeScript

## Componentes
* Solo funcionales. Prohibido `React.FC` y `React.FunctionComponent`: usa una función normal con props tipadas.
* Los componentes de presentación reciben props y devuelven JSX. Estado y efectos viven en un custom hook `useXxx`.

## Props y eventos
* Props con `readonly`. Prohibido `Function` y `any` en callbacks: `(id: string) => void`.
* Props de evento: `onXxx`. Manejadores internos: `handleXxx`.

## Estado
* Inmutable: nada de `push`, `splice`, asignación por índice ni `delete` sobre el estado; usa spread.
* No guardes en `useState` lo que puede derivarse de props u otro estado; calcúlalo en el render. `useMemo` solo si el coste es significativo.

## Efectos
* Prohibido `useEffect` para transformar props o sincronizar estado local.
* Datos de servidor: TanStack Query o SWR, Server Components, o `use()`. Un fetch dentro de un efecto exige `AbortController`.
* Todo efecto con suscripción, listener, websocket o timer devuelve su función de limpieza.

## Contexto
* No exportes el `Context` desnudo: exporta el `Provider` y un hook que lance error si se usa fuera de él.

## Listas y accesibilidad
* `key` única y estable; nunca el índice en listas que se reordenan, insertan o eliminan.
* Elementos interactivos con etiquetas semánticas (`button`, `a`); nunca `div` o `span` con `onClick`.
