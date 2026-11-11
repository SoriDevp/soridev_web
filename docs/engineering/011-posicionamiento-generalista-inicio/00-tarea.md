> **Trazabilidad:** [Modalidad: Ágil] | [Estado: En Progreso]

# Tarea 011: Reenfoque generalista del copy de portada y perfil

## 1. Objetivo y alcance
* **Problema:** el titular principal (`aboutHeadline`: *«Desarrollador de Software enfocado en Energía y Sistemas Conectados»*), la descripción global (`siteConfig`) y varios textos de soporte en portada y pie transmiten un enfoque exclusivo hacia el sector energético e IoT, lo que puede provocar descartes tempranos en procesos de selección generalistas (desarrollo web, móvil, backend o software de gestión) para un perfil junior de DAM.
* **Alcance:** actualizar el titular, subtítulo, metadatos y narrativa profesional en `src/lib/about.ts`, `src/lib/site.ts`, `src/components/profile/HomeHero.tsx`, `src/components/profile/AboutSection.tsx`, `src/components/layout/SiteFooter.tsx` y `src/app/contacto/page.tsx` hacia un posicionamiento generalista en desarrollo de software con la trayectoria en industria y energía como valor diferencial. Fuera de alcance: cambios de diseño visual, circuito SVG de fondo o fichas técnicas de `/proyectos`.

## 2. Decisión técnica
* **Enfoque:** situar el rol contratable en el primer plano del `<h1>` (*«Desarrollador de Software Multiplataforma y Web»*) y detallar en el subtítulo y en «Sobre mí» la construcción de aplicaciones web, móviles y APIs, presentando la experiencia previa en electricidad y renovables como ventaja adicional en diagnóstico, procesos operativos e integración técnica.
* **Alternativa descartada:** mantener el titular actual de nicho (reduce oportunidades fuera del sector energético/IoT) o eliminar por completo las referencias técnicas previas (diluye la diferenciación frente a otros perfiles recién titulados en DAM).

## 3. Implementación
* **Archivos impactados:** `src/lib/about.ts`, `src/lib/site.ts`, `src/components/profile/HomeHero.tsx`, `src/components/profile/AboutSection.tsx`, `src/components/layout/SiteFooter.tsx`, `src/app/contacto/page.tsx`.
- [x] Actualizar `aboutHeadline` y `aboutParagraphs` en `src/lib/about.ts` con foco principal en desarrollo de software.
- [x] Ajustar `headlineAccent` en `src/components/profile/HomeHero.tsx` para resaltar `"Multiplataforma y Web"` en el `<h1>`.
- [x] Actualizar `siteConfig.title` y `siteConfig.description` en `src/lib/site.ts`, el cierre del bloque lateral en `AboutSection.tsx`, el pie en `SiteFooter.tsx` y los metadatos de `src/app/contacto/page.tsx`.

## 4. Verificación
* **Comando o test:** `npx tsc --noEmit`, `npm run lint` y `npm run build`
* **Salida esperada:** compilación de tipos, linter y generación estática sin errores, y renderizado correcto del `<h1>` con el nuevo fragmento resaltado en `/`.
* **Salida real:** pendiente de ejecución en local por el Tech Lead (`AGENTS.md`, regla 3).
