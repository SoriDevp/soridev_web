---
trigger: glob
globs: "**/*.css, src/**/*.tsx, postcss.config.*"
description: "Estándares de Tailwind CSS 4: configuración CSS-first (@theme), tokens del portfolio, composición de clases y accesibilidad visual."
---

# Estándares Tailwind CSS 4

## Configuración CSS-first y tokens
* Usa `@import "tailwindcss";` y define tokens del tema en `@theme { ... }` dentro de `src/app/globals.css`. No crees `tailwind.config.js/ts` salvo necesidad justificada.
* Reutiliza los tokens del proyecto (`--color-portfolio-*`, `--font-sans`, `--font-mono`) mediante clases de utilidad (`bg-portfolio-panel`, `text-portfolio-muted`, `border-portfolio-line`) en lugar de valores hexadecimales hardcodeados en JSX.

## Composición de estilos
* Prefiere clases de utilidad frente a CSS personalizado o `style={...}`; reserva `style` únicamente para valores dinámicos calculados en ejecución.
* Prohibido interpolar nombres de clase (`bg-${color}-500`): usa diccionarios completos de clases estáticas para que Tailwind las incluya en el build.
* Extrae componentes React reutilizables antes que usar `@apply`; limita `src/app/globals.css` a `@theme`, reglas base mínimas y fondos globales.

## Responsive y accesibilidad visual
* Escribe utilidades con enfoque mobile-first (`sm:`, `md:`, `lg:`).
* Asegura estado de foco visible (`focus-visible:`) en enlaces y botones, y contraste legible sobre los fondos oscuros del portfolio.

