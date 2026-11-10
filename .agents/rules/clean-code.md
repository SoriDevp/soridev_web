---
trigger: model_decision
description: "Aplica al escribir, modificar o revisar código en cualquier lenguaje: arquitectura, manejo de errores, verificación, nombres, comentarios y bloques de documentación."
---

# Clean Code Universal

## Arquitectura
* Separa responsabilidades: la lógica de negocio no depende de HTTP, persistencia ni UI.
* Cada módulo, clase o función tiene un único motivo de cambio.

## Errores (fail-fast)
* Prohibido: `catch` vacío, capturar solo para loguear sin relanzar, y devolver `null`/`undefined` que oculte un fallo.
* Valida precondiciones en la frontera del sistema.
* Ante estado inválido o error irrecuperable, falla de inmediato con una excepción o error de dominio descriptivo.
* Los errores de negocio previsibles pueden modelarse como valor (`Result`) donde el lenguaje lo permita; los inesperados lanzan excepción. No mezcles ambos estilos en un mismo módulo.

## Verificación
* Toda implementación, módulo o endpoint se entrega indicando al final de la respuesta el test o comando exacto de consola para que el desarrollador lo compruebe (sin ejecutarlo salvo petición expresa).

## Nombres y comentarios
* Nombres autoexplicativos en inglés: `camelCase` para variables y funciones; `PascalCase` para clases, componentes e interfaces.
* Comentarios `//` solo para el porqué (decisión de negocio atípica, algoritmo no intuitivo). No comentes lo evidente. Sin código muerto comentado.

## Bloques de documentación (TSDoc / JSDoc / Javadoc)
* Obligatorios en API pública exportada, utilidades compartidas (`utils/`, `helpers/`) y lógica con efectos colaterales o algoritmos complejos.
* Prohibidos en funciones privadas triviales y para repetir tipos (`@param name - string con el nombre`).
* Estructura: resumen de una o dos líneas; `@param` solo con restricciones de negocio (rangos, unidades); `@returns` con casos frontera (`null`, vacío); `@throws {Tipo}` por cada excepción de dominio controlada; `@example` solo en utilidades de sintaxis no obvia.
