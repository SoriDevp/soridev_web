> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 003: Perfil personal en «Sobre mí» y sección de Formación

## 1. Objetivo y alcance
* **Problema:** el texto de «Sobre mí» mencionaba un proyecto concreto (`EMA`) en lugar de centrarse en el perfil profesional de Esteban Calo, y faltaba una sección dedicada a su formación académica.
* **Alcance:** actualizar la narrativa en `src/lib/about.ts` (centro `I.E.S. Chan do Monte`, prácticas en `SIGA98` y enfoque tecnología + energía, sin nombrar proyectos), añadir `EducationSection.tsx` con formación reglada y complementaria del CV, e integrarla en `/` y `/sobre-mi`.

## 2. Decisión técnica
* **Enfoque:** separar «Formación» en `EducationSection` reutilizable en `/` y `/sobre-mi` con rejilla `lg:grid-cols-12` (`lg:col-span-8` reglada + `lg:col-span-4` complementaria) y cambiar el CTA secundario de «Sobre mí» al perfil de GitHub.
* **Alternativa descartada:** incrustar una lista plana dentro del bloque de texto biográfico, que saturaría la tarjeta principal.

## 3. Implementación
* **Archivos impactados:** `src/lib/about.ts`, `src/components/AboutSection.tsx`, `src/components/EducationSection.tsx`, `src/app/page.tsx`, `src/app/sobre-mi/page.tsx`, `BITACORA.md`.
- [x] Reescribir `aboutParagraphs` y CTA secundario en `src/lib/about.ts` con datos reales de `CV-Esteban_Calo.pdf` e indicaciones del Tech Lead.
- [x] Añadir `aboutEducation` y `aboutCourses` tipados en `src/lib/about.ts`.
- [x] Crear `src/components/EducationSection.tsx` y montarla en `/` y `/sobre-mi`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`
* **Salida esperada:** código `0` sin errores.
* **Salida real:** código `0` sin errores.

