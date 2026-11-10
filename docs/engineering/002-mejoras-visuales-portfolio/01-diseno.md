> **Trazabilidad:** [Inicio de ciclo] | [Estado: Aprobado] | [Siguiente: 02-justificacion.md ->]

# 01 — Diseño: Mejoras visuales y escalabilidad de proyectos

## 1. Necesidad
El portfolio concentraba toda la interfaz en un contenedor estrecho (`max-w-5xl` = `1024px`) centrado en pantalla, con un grid de proyectos de una sola columna y un modelo de ficha pensado solo para proyectos con subcomponentes complejos. Con la entrada de nuevos proyectos, la interfaz necesita aprovechar todo el ancho útil de pantalla con márgenes razonables y escalar de 1 a N proyectos sin saturar la portada ni exigir rediseños.

## 2. Alcance
* **Dentro:**
  * Contenedor único fluido `PageContainer` (`max-w-[1800px]` con márgenes adaptativos hasta `2xl:px-20`) aplicado a cabecera, secciones y pie.
  * Sistema de diseño base en `src/app/globals.css` (`color-scheme: dark`, textura sutil, `text-wrap`, `:focus-visible`, `prefers-reduced-motion`) y enlace de salto accesible (`skip-link`).
  * Modelo escalable en `src/lib/projects/types.ts` e `index.ts` (`featured`, `category`, `components` vacío opcional, `capabilities`/`limits` opcionales).
  * Portada con `HomeHero`, proyectos destacados y rejilla multi-columna (`md:grid-cols-2 xl:grid-cols-3`), además de barra de filtros por categoría/estado en `/proyectos`.
  * Detalle de proyecto (`/proyectos/[id]`) en 2 columnas en escritorio con índice lateral sticky, integración de `BackToProjectsLink` y `ComponentIndexBadge`, y limpieza de marcas Markdown literales en `ema.ts`.
  * Sección «Sobre mí» abierta en 2 columnas (`lg:grid-cols-12`) + fila de 4 pilares con iconos SVG monocromos en lugar de emojis.
* **Fuera:**
  * Backend para envío de email (diferido a una unidad posterior).
  * Nuevos proyectos reales (solo se prepara la arquitectura escalable y se alinea `ema.ts`).

## 3. Requisitos
* **Funcionales:** compatibilidad completa con `output: "export"`, rutas estáticas (`/`, `/proyectos`, `/sobre-mi`, `/proyectos/[id]`), filtros client-side en `/proyectos` y navegación por anclas en detalle.
* **No funcionales:** cero dependencias nuevas, WCAG 2.1 AA en foco/contraste, `prefers-reduced-motion`, tipografía fluida y lectura cómoda (`max-w-[70ch]` en párrafos).

## 4. Propuesta preliminar
Aprobada en `implementation_plan.md`.

