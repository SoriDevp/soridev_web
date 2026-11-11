---
name: unidad-trabajo
description: Gestiona el ciclo de construcción atómica (SELC) en docs/engineering/. Úsalo al iniciar o avanzar una funcionalidad, módulo, cambio de arquitectura, bugfix o tarea rápida, o cuando el usuario pida "nueva unidad de trabajo", "diseño", "justificación", "guía de implementación", "registrar pruebas" o "tarea rápida".
---

# Unidad de trabajo (SELC)

Registro de ingeniería de cómo se construye el software. Cada unidad vive en `docs/engineering/XXX-<nombre-kebab>/`, con `XXX` igual al siguiente índice libre de tres dígitos.

## 1. Clasifica antes de crear nada
| Tipo | Cuándo | Archivos |
| :--- | :--- | :--- |
| **A. Estándar** | Módulo nuevo, flujo crítico, cambio de modelo de datos, integración externa o contrato de API | `01-diseno.md`, `02-justificacion.md`, `03-implementacion.md`, `04-pruebas.md` |
| **B. Ágil** | Bugfix, refactor acotado, script, ajuste de configuración o de dependencias | `00-tarea.md` |
| **Sin unidad** | Cambio trivial (errata, renombrado local, una línea evidente) | Ninguno; basta con la verificación |

Propón el tipo en una línea. Si el usuario no lo corrige, sigue.

## 2. Plantillas
Están en [`resources/plantillas.md`](./resources/plantillas.md). Lee solo la sección del archivo que vas a generar.

## 3. Flujo tipo B
1. Crea la carpeta y `00-tarea.md` con el estado `En Progreso`.
2. Implementa siguiendo el checklist.
3. Ejecuta la verificación, anota la salida real y cambia el estado a `Cerrado`.

## 4. Flujo tipo A
1. **Diseño** (`01`): sale del debate con el usuario. Estado `En Debate` hasta que lo apruebe.
2. **Justificación** (`02`): riesgos, alternativas descartadas y decisión. Si la unidad no toca código (modelo de datos o elección de stack), ciérrala aquí con el estado `Concluido en Justificación`.
3. **Implementación** (`03`): flujo técnico, archivos afectados y checklist atómico. Marca cada tarea al terminarla.
4. **Pruebas** (`04`): al menos una prueba positiva y una negativa (fail-fast), con salida real capturada. Estado `Verificado y Cerrado`.

Cada archivo empieza con la línea de trazabilidad de la plantilla, que enlaza con el anterior y el siguiente.

## 5. Cierre
* Añade una línea a `BITACORA.md` con el número de unidad y su resultado.
* Al cerrar un trabajo con cambios pendientes, incluye al final los comandos exactos en PowerShell para añadir los cambios (git add), el mensaje de commit (git commit -m "tipo(alcance): descripción") y la subida de la rama (git push), sin ejecutar commit ni push sin confirmación previa.
