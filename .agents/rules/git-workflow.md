---
trigger: model_decision
description: "Aplica al crear commits, ramas o preparar cambios en git: formato de mensajes y estrategia de ramas."
---

# Flujo Git

## Commits
* Formato `tipo(alcance): descripción`, en español claro y en minúsculas tras el prefijo.
* Tipos: `feat`, `fix`, `refactor` (sin cambio de comportamiento), `chore`, `docs`, `test`.
* `git commit` y `git push` requieren confirmación previa (regla suprema 1).

## Ramas
* Prohibido hacer commits directos en `main` o `develop`.
* Nombres: `feature/<nombre>`, `fix/<nombre>`, `refactor/<nombre>`.

