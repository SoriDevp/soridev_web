> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 004: Incorporación del proyecto SunOps (ficha general privada)

## 1. Objetivo y alcance
* **Problema:** añadir `SunOps` al catálogo público de proyectos con información general, manteniendo su código privado (sin enlaces a GitHub ni detalle de contratos internos).
* **Alcance:** copiar el logo desde `O:\Soriyama.dev\SunOps\apps\web\public\logo.webp` a `public/projects/sunops/logo.webp`, crear `src/lib/projects/sunops.ts`, registrarlo en `src/lib/projects/index.ts` y ajustar las columnas adaptativas de `ProjectGrid` / `ProjectCatalogFilter` para 2 proyectos.

## 2. Decisión técnica
* **Enfoque:** ficha general (`components: []`, `links: []`, `featured: false`, `category: "Web y Apps"`) aprovechando la estructura escalable de `PortfolioProject`.
* **Alternativa descartada:** añadir subcomponentes técnicos detallados o enlazar a un repositorio inexistente/privado.

## 3. Implementación
* **Archivos impactados:** `public/projects/sunops/logo.webp`, `src/lib/projects/sunops.ts`, `src/lib/projects/index.ts`, `src/components/ProjectCard.tsx`, `src/components/ProjectGrid.tsx`, `src/components/ProjectCatalogFilter.tsx`, `BITACORA.md`.
- [x] Copiar `logo.webp` a `public/projects/sunops/logo.webp`.
- [x] Crear `src/lib/projects/sunops.ts` y registrarlo en `src/lib/projects/index.ts`.
- [x] Ajustar rejilla adaptativa cuando hay 1 o 2 proyectos secundarios para aprovechar el ancho completo.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`
* **Salida esperada:** código `0` sin errores.
* **Salida real:** código `0` sin errores.
