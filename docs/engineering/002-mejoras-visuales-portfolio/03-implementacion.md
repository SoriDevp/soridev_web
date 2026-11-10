> **Trazabilidad:** [<- Anterior: 02-justificacion.md] | [Estado: Completado] | [Siguiente: 04-pruebas.md ->]

# 03 — Implementación: Mejoras visuales y escalabilidad de proyectos

## 1. Flujo técnico
1. Base de diseño: `globals.css`, `PageContainer.tsx`, `PageShell.tsx` (skip link + `<main id="main-content">`).
2. Modelo escalable: `src/lib/projects/types.ts`, `src/lib/projects/index.ts`, `src/lib/projects/ema.ts` (añadir `featured`, `category`, limpiar marcas Markdown literales).
3. Chrome y navegación: `SiteHeader.tsx` (+ `NavLinks.tsx`), `SiteFooter.tsx`.
4. Portada y catálogo: `HomeHero.tsx`, `ProjectGrid.tsx`, `ProjectCard.tsx`, `ProjectCatalogFilter.tsx`, `StatusBadge.tsx`, `TechTag.tsx`, `src/app/page.tsx`, `src/app/proyectos/page.tsx`, eliminar `HeroSection.tsx`.
5. Detalle de proyecto: `ProjectDetailHero.tsx`, `ProjectOverviewSection.tsx`, `ProjectComponentsSection.tsx`, `ProjectComponentCard.tsx`.
6. Sobre mí: `AboutSection.tsx`, `PhilosophyCard.tsx`.

## 2. Archivos impactados
* `src/components/PageContainer.tsx`: creación
* `src/components/NavLinks.tsx`: creación
* `src/components/ProjectCatalogFilter.tsx`: creación
* `src/components/HeroSection.tsx`: eliminación
* `src/app/globals.css`, `src/app/page.tsx`, `src/app/proyectos/page.tsx`: modificación
* `src/lib/projects/types.ts`, `src/lib/projects/index.ts`, `src/lib/projects/ema.ts`: modificación
* `src/components/PageShell.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `HomeHero.tsx`, `ProjectGrid.tsx`, `ProjectCard.tsx`, `StatusBadge.tsx`, `TechTag.tsx`, `ProjectDetailHero.tsx`, `ProjectOverviewSection.tsx`, `ProjectComponentsSection.tsx`, `ProjectComponentCard.tsx`, `AboutSection.tsx`, `PhilosophyCard.tsx`: modificación

## 3. Checklist
- [x] **Tarea 1:** Tokens, estilos base en `globals.css`, `PageContainer` y `PageShell` accesible.
- [x] **Tarea 2:** Modelo escalable de proyectos (`types.ts`, `index.ts`, limpieza en `ema.ts`).
- [x] **Tarea 3:** `SiteHeader` (con `NavLinks`), `SiteFooter` y `HomeHero` en portada.
- [x] **Tarea 4:** `ProjectGrid`, `ProjectCard`, `ProjectCatalogFilter`, `StatusBadge` y `TechTag`.
- [x] **Tarea 5:** Detalle (`/proyectos/[id]`) con índice sticky, `BackToProjectsLink` y `ComponentIndexBadge`.
- [x] **Tarea 6:** `AboutSection` y `PhilosophyCard` con iconos SVG monocromos.
