> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 011: Reenfoque generalista del copy de portada y perfil

## 1. Objetivo y alcance
* **Problema:** el titular principal (`aboutHeadline`: *«Desarrollador de Software enfocado en Energía y Sistemas Conectados»*), la descripción global (`siteConfig`) y varios textos de soporte en portada y pie transmiten un enfoque exclusivo hacia el sector energético e IoT, lo que puede provocar descartes tempranos en procesos de selección generalistas (desarrollo web, móvil, backend o software de gestión) para un perfil junior de DAM.
* **Alcance:** actualizar el titular, subtítulo, metadatos y narrativa profesional en `src/lib/about.ts`, `src/lib/site.ts`, `src/components/profile/HomeHero.tsx`, `src/components/profile/AboutSection.tsx`, `src/components/layout/SiteFooter.tsx` y `src/app/contacto/page.tsx` hacia un posicionamiento generalista en desarrollo de software con la trayectoria en industria y energía como valor diferencial; incorporar citas de apertura consistentes mediante `SectionQuote` en «Mi filosofía de trabajo», «Experiencia profesional», «Formación» y «Stack y herramientas principales»; concretar en `SIGA98` la aplicación de gestión de incidencias con Java/Spring y React; y depurar y agrupar las etiquetas del stack en `aboutTechStackGroups` con soporte de `Spring.svg` en `src/lib/tech-icons.ts`. Fuera de alcance: cambios de diseño visual, circuito SVG de fondo o fichas técnicas de `/proyectos`.

## 2. Decisión técnica
* **Enfoque:** situar el rol contratable en el primer plano del `<h1>` (*«Desarrollador de Software Multiplataforma y Web»*) y detallar en el subtítulo y en «Sobre mí» la construcción de aplicaciones web, móviles y APIs, presentando la experiencia previa en electricidad y renovables como ventaja adicional en diagnóstico, procesos operativos e integración técnica; extraer `SectionQuote` en `src/components/ui/SectionQuote.tsx` para unificar el formato `<blockquote>` de `aboutPhilosophyQuote`, `aboutExperienceQuote`, `aboutEducationQuote` y `aboutStackQuote`; depurar las 20 etiquetas planas de stack a dos grupos concretos (`Uso en proyectos` con `Java`, `Spring`, `React`, `TypeScript`, `Next.js`, `Tailwind CSS`, `Node.js`, `NestJS`, `SQL`, `Android`, y `Base y entorno` con `C++`, `Docker`, `Linux`, `Git`) omitiendo herramientas accesorias ya detalladas en proyectos o implícitas (`Capacitor`, `Prisma`, `PostgreSQL`, `HTML`, `CSS`, `JavaScript`, `GitHub`).
* **Alternativa descartada:** mantener el titular actual de nicho (reduce oportunidades fuera del sector energético/IoT), eliminar por completo las referencias técnicas previas (diluye la diferenciación frente a otros perfiles recién titulados en DAM), apilar `<p>` descriptivo + `<blockquote>` en cabeceras o mantener 20 etiquetas planas con herramientas secundarias.

## 3. Implementación
* **Archivos impactados:** `src/lib/about.ts`, `src/lib/tech-icons.ts`, `src/lib/site.ts`, `src/components/ui/SectionQuote.tsx`, `src/components/profile/HomeHero.tsx`, `src/components/profile/AboutSection.tsx`, `src/components/profile/ExperienceSection.tsx`, `src/components/profile/EducationSection.tsx`, `src/components/layout/SiteFooter.tsx`, `src/app/contacto/page.tsx`, `public/tech/Spring.svg`, `BITACORA.md`.
- [x] Actualizar `aboutHeadline` y `aboutParagraphs` en `src/lib/about.ts` con foco principal en desarrollo de software.
- [x] Añadir `aboutPhilosophyQuote`, `aboutExperienceQuote`, `aboutEducationQuote` y `aboutStackQuote` en `src/lib/about.ts` y extraer `SectionQuote` en `src/components/ui/SectionQuote.tsx`.
- [x] Renderizar `SectionQuote` en `AboutSection.tsx`, `ExperienceSection.tsx` y `EducationSection.tsx` sustituyendo las líneas descriptivas previas.
- [x] Depurar y agrupar el stack en `aboutTechStackGroups` (`about.ts`), registrar `Spring.svg` en `tech-icons.ts`, concretar el trabajo en `SIGA98` y actualizar el renderizado en `AboutSection.tsx`.
- [x] Ajustar `headlineAccent` en `src/components/profile/HomeHero.tsx` para resaltar `"Multiplataforma y Web"` en el `<h1>`.
- [x] Actualizar `siteConfig.title` y `siteConfig.description` en `src/lib/site.ts`, el cierre del bloque lateral en `AboutSection.tsx`, el pie en `SiteFooter.tsx` y los metadatos de `src/app/contacto/page.tsx`.
- [x] Registrar entrada en `BITACORA.md`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`, `npm run lint` y `npm run build`
* **Salida esperada:** compilación de tipos, linter y generación estática sin errores, y renderizado correcto del `<h1>` con el nuevo fragmento resaltado en `/`.
* **Salida real:** `npx tsc --noEmit` (código `0`), `npm run build` (código `0`, 10/10 páginas estáticas y 6 segmentos RSC normalizados en `out/`); `npm run lint` falló por el import preexistente de `eslint-config-next/core-web-vitals` en `eslint.config.mjs`.
