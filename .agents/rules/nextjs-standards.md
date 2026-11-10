---
trigger: glob
globs: "src/app/**, next.config.*, src/components/**/*.tsx"
description: "Estándares de Next.js 16 (App Router con export estático): Server Components por defecto, rutas dinámicas, imágenes y metadatos."
---

# Estándares Next.js 16 (Export Estático)

## App Router y `output: "export"`
* Server Components por defecto; añade `"use client"` solo en componentes hoja con estado, eventos del navegador o hooks de React.
* Prohibido `headers()`, `cookies()`, Server Actions, Route Handlers dinámicos o `middleware` que requieran servidor Node/Edge en el portfolio estático.
* Toda ruta dinámica (`[id]`), `sitemap.ts` y `robots.ts` declara `export const dynamic = "force-static"`. Las rutas dinámicas implementan `generateStaticParams()`.
* En Next.js 16, `params` y `searchParams` en `page.tsx`, `layout.tsx` y `generateMetadata` llegan como `Promise<...>` y se resuelven con `await`.

## Navegación, imágenes y metadatos
* Usa `<Link>` de `next/link` para navegación interna y respeta `trailingSlash: true` en URLs canónicas.
* Con `images.unoptimized: true` en `next.config.ts`, define siempre `alt` y dimensiones o relación de aspecto (`aspect-*`) para evitar saltos de layout (CLS).
* Declara `metadata` o `generateMetadata` y `viewport` tipados (`import type { Metadata, Viewport } from "next"`) en layouts y páginas.

## Integraciones externas futuras (email)
* Cualquier llamada al futuro backend de envío de email se ejecutará desde cliente vía `fetch` a un endpoint configurado en `NEXT_PUBLIC_*`, validando la respuesta en runtime y sin incluir secretos en el bundle estático.

