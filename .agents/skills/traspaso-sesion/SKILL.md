---
name: traspaso-sesion
description: Resume la sesión de trabajo y sobrescribe HANDOFF.md para continuar en otra conversación o con otro modelo. Úsalo cuando el usuario pida "resume la conversación", "traspasa la sesión", "prepara el handoff", "cambio de modelo", "cambio de conversación" o "pasa el testigo".
---

# Traspaso de Sesión

`HANDOFF.md` guarda el estado vivo del trabajo. Se sobrescribe en cada traspaso; el histórico va en `BITACORA.md`. Mantenlo por debajo de 60 líneas.

## Pasos
1. Revisa el estado real del repositorio (archivos cambiados) para que la lista sea exacta.
2. Reúne de la conversación: objetivos (completados y en curso), decisiones técnicas con su motivo y alternativas descartadas, archivos creados, editados o eliminados, enlaces consultados y tareas pendientes priorizadas.
3. Sobrescribe `HANDOFF.md` con [`resources/HANDOFF.template.md`](./resources/HANDOFF.template.md). Toma el Tech Lead de `AGENTS.md`.
4. En el chat, confirma la actualización y entrega el prompt de arranque del apartado 7, listo para copiar.

Tono sobrio, según la regla suprema de estilo de `AGENTS.md`.
