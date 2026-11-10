---
name: iniciar-proyecto
description: Ejecuta el onboarding de un proyecto derivado de Dev Codex: entrevista de dominio, rellena AGENTS.md, poda las tecnologías no usadas, reinicia la bitácora y acuerda el hito cero. Úsalo cuando el usuario diga "iniciar proyecto", "nuevo proyecto", "configurar proyecto" o "setup inicial", o cuando AGENTS.md tenga el estado de bootstrap PENDIENTE.
---

# Inicio de Proyecto (bootstrap)

No crees carpetas, no sugieras comandos de instalación ni generes código hasta terminar este procedimiento. Si el usuario mantiene el propio Dev Codex, no lo ejecutes.

## 1. Entrevista en tres fases
Pregunta en bloques de hasta tres preguntas, con opciones cuando existan.

**A. Dominio y actores**
1. ¿Qué problema concreto resuelve la aplicación?
2. ¿Quiénes la usan (anónimos, administradores, clientes externos, servicios)?
3. ¿Cuál es el flujo principal que debe funcionar sí o sí?

**B. Delimitación técnica o documental**
1. Nombre del proyecto y Tech Lead.
2. Tipo: Fullstack, Backend API, Frontend SPA, CLI/librería o Documental/Memoria (TFG, TFC, informes, propuestas).
3. Stack frontend, backend y persistencia (o formato/estructura si es documental).
4. Entorno de ejecución y si requiere redacción humana de memoria o informes.

Stacks con reglas y skills incluidos: React 19 + TypeScript (Vite), TypeScript/Node, Java 25 + Spring Boot 4 y Redacción documental (`writing-standards` + `redaccion-natural`). Cualquier otro stack es válido, pero no tiene reglas ni skills: avísalo y propón crear las reglas mínimas como primera unidad de trabajo.

**C. Alcance del MVP**
1. ¿Qué queda expresamente fuera de la primera entrega?
2. Si incluye memoria o informes, ejecuta el paso 1 del skill `redaccion-natural` para crear `VOICE.md` con una muestra del autor.

## 2. Actualizar AGENTS.md
Sustituye los `{{...}}` del bloque "Contexto del proyecto" por los datos recogidos, cambia **Estado de bootstrap** a COMPLETADO y ajusta el bloque "Entorno" si no es Windows/PowerShell.

## 3. Poda del stack
Compara el stack acordado con el catálogo y lista lo que sobra. Cada tecnología o ámbito es una regla más una carpeta de skill (la guía extensa vive en `references/` dentro del skill):

| Si no se usa | Eliminar |
| :--- | :--- |
| Java / Spring | `.agents/rules/java-standards.md`, `.agents/skills/java-spring-master/` |
| React | `.agents/rules/react-standards.md`, `.agents/skills/react-guide/` |
| TypeScript (React lo implica) | `.agents/rules/typescript-standards.md`, `.agents/skills/typescript-expert/` |
| Redacción de memorias / informes | `.agents/rules/writing-standards.md`, `.agents/skills/redaccion-natural/` |
| Siempre (mantenimiento del Codex) | `scripts/`, `CONTRIBUTING.md` |

Muestra la lista exacta y espera confirmación antes de borrar. `CONTRIBUTING.md` debe desaparecer: `AGENTS.md` lo usa para distinguir el Codex de un proyecto derivado.

## 4. Reiniciar estado heredado
1. Sustituye `README.md` por un borrador breve del proyecto (propósito, stack, cómo arrancar).
2. Elimina el `HANDOFF.md` heredado; `traspaso-sesion` lo regenera.
3. Reemplaza `BITACORA.md` con [`resources/BITACORA.template.md`](./resources/BITACORA.template.md) rellenada.

## 5. Hito cero
Propón la primera unidad (`docs/engineering/001-<nombre>/`) según el eje crítico y espera aprobación:
* Estructura de información → `001-modelo-dominio`.
* Seguridad y acceso → `001-autenticacion-autorizacion`.
* Consumo de servicios → `001-cliente-integracion-externa`.
* Motor de cálculo o API REST → `001-esqueleto-dominio-api`.
* Memoria, TFG/TFC o propuesta → `001-indice-y-perfil-voz`.
* Stack sin reglas incluidas → `001-reglas-<stack>`.

Con el hito acordado, continúa con el skill `unidad-trabajo`.
