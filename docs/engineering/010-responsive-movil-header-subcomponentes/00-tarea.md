> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 010: Menú móvil en cabecera y adaptación responsive de subcomponentes

## 1. Objetivo y alcance
* **Problema:** en vista móvil, las opciones de `SiteHeader` desbordan el ancho del viewport porque el logotipo y los 5 enlaces en fila superan los 360–430 px disponibles; además, la sección y tarjetas de subcomponentes del proyecto (`ProjectComponentsSection`, `ProjectComponentCard`, `SpecTable`, `DetailList`) desbordan horizontalmente por falta de `min-w-0` en el `<aside>` con índice horizontal, ausencia de `grid-cols-1` (`minmax(0, 1fr)`) en las rejillas y cabecera/bloques sin reordenación para pantallas estrechas.
* **Alcance:** implementar navegación adaptativa con menú popover accesible en `SiteHeader` / `SiteNav`, ajustar `BrandLogo` y `globals.css`, y corregir/reordenar la vista móvil de subcomponentes y fichas de proyecto (`ProjectComponentsSection`, `ProjectComponentCard`, `ProjectDetailHero`, `ProjectOverviewSection`, `ProjectCard`, `SpecTable`, `DetailList`, `MediaGallery`, `TechTag` y rejillas principales). Fuera de alcance: cambios de contenido o nuevas dependencias externas.

## 2. Decisión técnica
* **Enfoque:** usar un único `<nav>` semántico que mantiene el árbol de enlaces unificado (`navbar` de `modern-web-guidance`): botón de menú con `popover="auto"` (con fallback de estado cuando `popover` nativo no exista y `inset-block-start` previo a `anchor()`), medido mediante `ResizeObserver` (`scrollWidth <= clientWidth`) para conmutar la clase `.is-wide` sin depender de un breakpoint fijo; en subcomponentes, reemplazar la tira horizontal desbordante del índice móvil por una rejilla adaptable (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-col`), añadir `grid-cols-1` + `min-w-0` + `break-words` en rejillas/tarjetas y reordenar la cabecera y acciones de cada tarjeta para lectura vertical cómoda en móvil.
* **Alternativa descartada:** ocultar enlaces en móvil o duplicar el árbol `<nav>` en dos componentes separados (duplica markup y rompe la coherencia de lectores de pantalla), o añadir librerías externas de drawer/popover (innecesario frente a la API nativa y sin autorización de nuevas dependencias).

## 3. Implementación
* **Archivos impactados:** `src/app/globals.css`, `src/app/contacto/page.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/BrandLogo.tsx`, `src/components/layout/NavLinks.tsx`, `src/components/layout/ContactHeaderLink.tsx`, `src/components/projects/ProjectComponentsSection.tsx`, `src/components/projects/ProjectComponentCard.tsx`, `src/components/projects/ProjectDetailHero.tsx`, `src/components/projects/ProjectOverviewSection.tsx`, `src/components/projects/ProjectCard.tsx`, `src/components/projects/ProjectGrid.tsx`, `src/components/projects/ProjectCatalogFilter.tsx`, `src/components/projects/SpecTable.tsx`, `src/components/projects/MediaGallery.tsx`, `src/components/ui/DetailList.tsx`, `src/components/ui/TechTag.tsx`, `src/components/profile/HomeHero.tsx`, `src/components/profile/AboutSection.tsx`, `src/components/profile/ExperienceSection.tsx`, `src/components/profile/EducationSection.tsx`, `BITACORA.md`.
- [x] Implementar navegación adaptativa con menú popover accesible en `SiteHeader` y estilos en `globals.css`.
- [x] Corregir desbordamiento y reordenar `ProjectComponentsSection`, `ProjectComponentCard` y componentes auxiliares para vista móvil.
- [x] Añadir `grid-cols-1`, `min-w-0` y ajustes de flujo en el resto de rejillas para prevenir desbordamiento horizontal.
- [x] Registrar entrada en `BITACORA.md`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`, `npm run lint` y `npm run build`
* **Salida esperada:** compilación de tipos, linter y build estático sin errores ni desbordamiento horizontal en viewports móviles (360 px / 390 px).
* **Salida real:** cierre confirmado por el Tech Lead tras revisión en local (comprobación estática no ejecutada por el agente según `AGENTS.md` regla 3).
