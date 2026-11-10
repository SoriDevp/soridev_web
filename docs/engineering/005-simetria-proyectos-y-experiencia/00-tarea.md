> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 005: Simetría de proyectos, estado En desarrollo y Experiencia profesional

## 1. Objetivo y alcance
* **Problema:** las tarjetas de proyectos cambiaban de formato entre destacado y secundario en lugar de mantener simetría a todo ancho, `SunOps` figuraba como `En pruebas` (`beta`) en lugar de `En desarrollo`, y faltaba una sección dedicada de experiencia profesional.
* **Alcance:** unificar el listado en `ProjectGrid` y `ProjectCatalogFilter` a ancho completo (`variant="featured"`), equilibrar el panel derecho de `ProjectCard` con capacidades clave cuando `components: []`, añadir el estado `development` (`En desarrollo`) a `ProjectStatus` y `StatusBadge`, crear `ExperienceSection` con los datos de `CV-Esteban_Calo.pdf` + `SIGA98`, y montarla en `/` y `/sobre-mi`.

## 2. Decisión técnica
* **Enfoque:** usar siempre `variant="featured"` en tarjetas de catálogo para garantizar simetría visual a ancho completo y añadir `aboutExperience` + `ExperienceSection` en rejilla `lg:grid-cols-3`.
* **Alternativa descartada:** alternar tarjetas horizontales y compactas, que rompía la simetría visual entre proyectos.

## 3. Implementación
* **Archivos impactados:** `src/lib/projects/types.ts`, `src/lib/projects/index.ts`, `src/lib/projects/sunops.ts`, `src/components/StatusBadge.tsx`, `src/components/ProjectCard.tsx`, `src/components/ProjectGrid.tsx`, `src/components/ProjectCatalogFilter.tsx`, `src/lib/about.ts`, `src/components/ExperienceSection.tsx`, `src/app/page.tsx`, `src/app/sobre-mi/page.tsx`, `BITACORA.md`.
- [x] Mostrar todos los proyectos a ancho completo de forma simétrica.
- [x] Añadir estado `development` («En desarrollo») y aplicarlo a `SunOps`.
- [x] Crear `ExperienceSection` y mostrarla en `/` y `/sobre-mi`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`
* **Salida esperada:** código `0` sin errores.
* **Salida real:** código `0` sin errores.

