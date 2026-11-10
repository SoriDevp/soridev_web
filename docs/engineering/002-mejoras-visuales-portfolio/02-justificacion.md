> **Trazabilidad:** [<- Anterior: 01-diseno.md] | [Estado: Aprobado] | [Siguiente: 03-implementacion.md ->]

# 02 — Justificación: Mejoras visuales y escalabilidad de proyectos

## 1. Problema
1. Los monitores de escritorio (1280px–1920px+) dejaban grandes bandas laterales vacías por `max-w-5xl` repetido en ocho componentes.
2. El catálogo en una columna no distingue entre un sistema multi-pieza (`EMA`) y proyectos más acotados que se incorporen después.
3. Los bloques de detalle y «Sobre mí» apilaban demasiado contenido vertical sin puntos de anclaje ni jerarquía entre superficies.

## 2. Riesgos
* **Pérdida de legibilidad en líneas anchas:** al ampliar el contenedor a `1800px`, los párrafos pueden volverse difíciles de leer si superan ~75 caracteres por línea. *Mitigación:* limitar únicamente los párrafos (`max-w-[70ch]`) mientras tarjetas, rejillas y tablas usan todo el ancho disponible.
* **Desbordamiento horizontal (`overflow-x`):** con rejillas amplias y textos largos o URLs técnicas. *Mitigación:* `min-w-0` en columnas flex/grid y `overflow-wrap: break-word`.
* **Degradación en exportación estática:** añadir interactividad que dependa de servidor. *Mitigación:* mantener páginas y datos estáticos; usar `"use client"` únicamente en `NavLinks` (ruta activa con `usePathname`) y `ProjectCatalogFilter` (filtrado en memoria).

## 3. Alternativas descartadas
* **Mantener `max-w-5xl` ampliando solo a `max-w-7xl`:** seguiría dejando demasiado espacio desaprovechado en monitores 1440p/1920p y mantendría la sensación de columna central estrecha.
* **Instalar una librería de iconos (`lucide-react`) o componentes:** innecesario para 6–8 iconos SVG propios y contrario a la regla YAGNI de dependencias.

## 4. Decisión adoptada
Centralizar la anchura en `PageContainer`, ampliar `PortfolioProject` de forma retrocompatible (`featured`, `category`, `components` vacío permitido) y estructurar portada, catálogo, detalle y «Sobre mí» en rejillas adaptativas hasta 3–4 columnas manteniendo párrafos acotados a `70ch`.

## 5. Fuentes
* `modern-web-guidance`: guías `css-layout`, `typography`, `color`, `visual-effects` y `accessibility`.
* Reglas del proyecto: `.agents/rules/nextjs-standards.md`, `.agents/rules/tailwind-standards.md`, `.agents/rules/react-standards.md`.

