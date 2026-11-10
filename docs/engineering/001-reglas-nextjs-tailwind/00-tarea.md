> **Trazabilidad:** [Modalidad: Ágil] | [Estado: Cerrado]

# Tarea 001: Reglas de Next.js 16 y Tailwind CSS 4

## 1. Objetivo y alcance
* **Problema:** el proyecto usa Next.js 16 (`output: "export"`) y Tailwind CSS 4, que no contaban con reglas específicas en `.agents/rules/` tras el bootstrap desde Dev Codex.
* **Alcance:** crear `.agents/rules/nextjs-standards.md` y `.agents/rules/tailwind-standards.md`, y alinear `.agents/rules/tech-matrix.md` con el stack real del portfolio. Fuera de alcance: cambios en código de `src/` o creación de skills extensos.

## 2. Decisión técnica
* **Enfoque:** reglas declarativas con `trigger: glob` acotadas a los archivos de App Router, componentes y CSS, alineadas con la configuración real (`next.config.ts`, `postcss.config.mjs`, `src/app/globals.css`).
* **Alternativa descartada:** crear carpetas de skills completos con `references/` antes de necesitarlos; se aplicará YAGNI y se ampliará solo si surgen flujos complejos (p. ej. al añadir el backend de email).

## 3. Implementación
* **Archivos impactados:**
  * `.agents/rules/nextjs-standards.md` (creación)
  * `.agents/rules/tailwind-standards.md` (creación)
  * `.agents/rules/tech-matrix.md` (actualización)
  * `BITACORA.md` (cierre de unidad)
- [x] Crear regla `.agents/rules/nextjs-standards.md` con `trigger: glob`.
- [x] Crear regla `.agents/rules/tailwind-standards.md` con `trigger: glob`.
- [x] Actualizar `.agents/rules/tech-matrix.md` con Next.js 16 y Tailwind CSS 4.
- [x] Registrar cierre en `BITACORA.md`.

## 4. Verificación
* **Comando o test:** revisión de frontmatter YAML, `globs`, tamaño (< 4 KB por regla) y coherencia con `next.config.ts` y `src/app/globals.css`.
* **Salida esperada:** ambas reglas con frontmatter `trigger: glob` válido, sin duplicar `react-standards.md` ni `typescript-standards.md`.
* **Salida real:** verificado tamaño (< 2 KB cada regla), frontmatter válido y ausencia de código modificado en `src/`.

