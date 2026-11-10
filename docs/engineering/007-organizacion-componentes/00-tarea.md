> **Trazabilidad:** [Modalidad: Ágil] | [Estado: En Progreso — pendiente de verificación local]

# Tarea 007: Organización de componentes por función

## 1. Objetivo y alcance
* **Problema:** los 26 archivos de `src/components/` estaban planos en un único directorio sin separación funcional.
* **Alcance:** agrupar los componentes en subcarpetas por función (`layout/`, `profile/`, `projects/`, `ui/`), actualizar todas las importaciones `@/components/...` en `src/app/` y `src/components/`, y documentar la estructura resultante en `README.md` y `BITACORA.md`. Fuera de alcance: cambios de UI, lógica de negocio o archivos barrel `index.ts`.

## 2. Decisión técnica
* **Enfoque:** cuatro directorios funcionales (`layout`, `profile`, `projects`, `ui`) con importaciones directas por ruta completa (`@/components/<grupo>/<Componente>`).
* **Alternativa descartada:** añadir archivos `index.ts` de barril en cada subcarpeta, para evitar mezclar fronteras Server/Client Component en el grafo de módulos de Next.js App Router.

## 3. Implementación
* **Archivos impactados:** 26 componentes reubicados bajo `src/components/{layout,profile,projects,ui}/`, `src/app/{page,sobre-mi/page,proyectos/page,proyectos/[id]/page}.tsx`, `README.md`, `BITACORA.md`.
- [x] Crear subdirectorios funcionales en `src/components/`.
- [x] Reubicar los 26 componentes según su función.
- [x] Actualizar las importaciones en `src/app/` y `src/components/`.
- [x] Documentar la estructura en `README.md` y registrar entrada en `BITACORA.md`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`, `npm run lint`, `npm run build`
* **Salida esperada:** código `0` sin errores de tipos, lint ni compilación estática.
* **Salida real:** pendiente de ejecución por el Tech Lead (regla de verificación en `AGENTS.md`).
