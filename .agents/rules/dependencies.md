---
trigger: model_decision
description: "Aplica antes de proponer o instalar una dependencia externa: YAGNI, prioridad nativa y criterios de selección."
---

# Dependencias (YAGNI)

* Prohibido añadir dependencias de forma anticipada. Cada paquete responde a una necesidad real, inmediata e insustituible.
* Antes de proponer una librería, comprueba si el lenguaje o runtime lo resuelve de forma nativa (`fetch`, utilidades de cadenas, matemáticas básicas).
* Toda propuesta cumple: mantenimiento activo (releases recientes), tipado oficial, sin CVEs activos conocidos.
* Toda propuesta incluye qué alternativa nativa se descartó y por qué la de terceros es superior.
