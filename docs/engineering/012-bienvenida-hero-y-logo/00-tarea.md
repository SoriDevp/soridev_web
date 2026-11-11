> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 012: Bienvenida cercana en portada y alineación SEO

## 1. Objetivo y alcance
* **Problema:** `siteConfig.description` se reutilizaba a la vez como meta descripción SEO/OpenGraph y como párrafo visible en `HomeHero`, sin reflejar todavía `Java` y `Spring` tras la actualización del perfil.
* **Alcance:** separar el texto de bienvenida de portada (`aboutHeroIntro` en `src/lib/about.ts` renderizado en `HomeHero.tsx`) de la meta descripción SEO (`siteConfig.description` en `src/lib/site.ts`), alineando ambos con el stack vigente (`Java`, `Spring`, `React`, `TypeScript`, `Node.js`). Fuera de alcance: cambios de diseño visual, logotipo o fichas técnicas de `/proyectos` y `/contacto`.

## 2. Decisión técnica
* **Enfoque:** mantener `siteConfig.description` orientado a buscadores y tarjetas sociales (conciso y sin saludo de cortesía inicial) y crear `aboutHeroIntro` en `src/lib/about.ts` con apertura directa en primera persona para `HomeHero`.
* **Alternativa descartada:** añadir *«Bienvenido a mi portfolio…»* directamente al inicio de `siteConfig.description` (penaliza los primeros caracteres en resultados de búsqueda y enfría el tono en `HomeHero`).

## 3. Implementación
* **Archivos impactados:** `src/lib/about.ts`, `src/lib/site.ts`, `src/components/profile/HomeHero.tsx`, `BITACORA.md`.
- [x] Añadir `aboutHeroIntro` en `src/lib/about.ts` y renderizarlo en `src/components/profile/HomeHero.tsx`.
- [x] Actualizar `siteConfig.description` en `src/lib/site.ts` con el stack vigente (`Java`, `Spring`, `React`, `TypeScript`, `Node.js`).
- [x] Registrar entrada en `BITACORA.md`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit` y `npm run build`
* **Salida esperada:** compilación de tipos y build estático sin errores, mostrando `aboutHeroIntro` en `/` y la descripción actualizada en los metadatos.
* **Salida real:** `npx tsc --noEmit` (código `0`) y `npm run build` (código `0`, 10/10 páginas estáticas y 6 segmentos RSC normalizados en `out/`).
