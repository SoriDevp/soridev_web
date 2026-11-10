> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 006: Portada enfocada en el perfil personal

## 1. Objetivo y alcance
* **Problema:** mostrar las tarjetas de proyectos en la portada inicial restaba foco al perfil profesional y evitaba que el visitante navegara hacia `/proyectos`.
* **Alcance:** retirar `ProjectGrid` de `src/app/page.tsx` manteniendo el título principal y la tarjeta lateral de proyecto destacado (`SunOps`) en `HomeHero`, y evitar la repetición del titular en `AboutSection` dentro de `/`.

## 2. Decisión técnica
* **Enfoque:** mantener en `/` `HomeHero` (con tarjeta destacada de `SunOps` y CTA hacia `/proyectos`), `AboutSection`, `ExperienceSection` y `EducationSection`, dejando el catálogo completo y filtros en `/proyectos`.
* **Alternativa descartada:** eliminar también la tarjeta destacada de `HomeHero`, lo que reducía el atractivo comercial de `SunOps` en portada.

## 3. Implementación
* **Archivos impactados:** `src/app/page.tsx`, `src/components/HomeHero.tsx`, `src/components/AboutSection.tsx`, `BITACORA.md`.
- [x] Retirar `ProjectGrid` de `src/app/page.tsx`.
- [x] Mantener en `HomeHero.tsx` la tarjeta lateral del proyecto destacado (`SunOps`) y añadir contador en el CTA hacia `/proyectos`.
- [x] Ocultar el titular duplicado en `AboutSection` cuando se muestra tras `HomeHero`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`
* **Salida esperada:** código `0` sin errores.
* **Salida real:** código `0` sin errores.

