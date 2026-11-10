> **Trazabilidad:** [Modalidad: Ágil] | [Estado: En Progreso — pendiente verificación local]

# Tarea 009: Normalización de segmentos RSC exportados en Windows (`out/`)

## 1. Objetivo y alcance
* **Problema:** al ejecutar `next build` con `output: "export"` en Windows (Next.js `16.4.6`), `node_modules/next/dist/export/index.js` usa `path.relative` con separador `\` antes de llamar a `convertSegmentPathToStaticExportFilename`, que solo sustituye `/`. Eso genera subdirectorios `out/<ruta>/__next.<ruta>/__PAGE__.txt` mientras el cliente solicita `/<ruta>/__next.<ruta>.__PAGE__.txt` (HTTP 404 en Apache).
* **Alcance:** añadir el script post-build `scripts/fix-export-segments.mjs` sin dependencias externas y enlazarlo al script `build` en `package.json`. Fuera de alcance: parchear `node_modules/`.

## 2. Decisión técnica
* **Enfoque:** script ESM nativo con `node:fs/promises` que aplana cualquier subdirectorio `__next.*` dentro de `out/` sustituyendo `/` por `.` en el nombre final.
* **Alternativa descartada:** parchear `node_modules/next` (se perdería en cada `npm install`) o depender de reglas de reescritura en `.htaccess`.

## 3. Implementación
* **Archivos impactados:** `scripts/fix-export-segments.mjs`, `package.json`, `BITACORA.md`.
- [x] Crear `scripts/fix-export-segments.mjs`.
- [x] Integrar el paso post-build en `package.json`.
- [x] Registrar entrada en `BITACORA.md`.

## 4. Verificación
* **Comando o test:** `node scripts/fix-export-segments.mjs` y `npm run build`
* **Salida esperada:** `[fix-export-segments] Segmentos RSC normalizados en out/: 6` y generación de `out/proyectos/__next.proyectos.__PAGE__.txt`.
* **Salida real:** pendiente de ejecución por el Tech Lead (`AGENTS.md` regla 3).

