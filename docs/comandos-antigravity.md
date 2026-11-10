# Guía Rápida de Comandos y Atajos para el Agente (Antigravity)

Referencia de comandos de barra (`/`), menciones (`@`), atajos de teclado y activadores de **Dev Codex** pensada para gastar el mínimo de tokens y obtener respuestas más rápidas.

---

## 1. Comandos de barra (`/`) en el chat

Escríbelos al principio del mensaje en el panel de chat:

| Comando | Para qué sirve | Cuándo usarlo y efecto en tokens |
| :--- | :--- | :--- |
| **`/compact`** | Resume y comprime el historial de la conversación actual para liberar ventana de contexto. | **El más importante para ahorrar tokens.** Úsalo cuando la conversación pase de 15–20 turnos y sigas en la misma tarea, antes de que el historial acumulado encarezca cada mensaje. |
| **`/plan`** | Pide al agente un plan paso a paso estructurado antes de tocar código. | Al empezar una funcionalidad mediana o grande (Modalidad Tipo A). Evita que el agente escriba código equivocado y tengas que gastar el doble corrigiéndolo. |
| **`/grill-me`** | El agente te hace una entrevista interactiva corta para cerrar dudas de diseño antes de implementar. | Cuando tienes una idea general pero faltan decisiones de arquitectura o casos límite. |
| **`/boost`** | Activa razonamiento profundo, planificación estratégica y verificación exhaustiva. | **Consume más tokens.** Úsalo solo en problemas complejos de arquitectura, concurrencia o bugs difíciles donde un modelo normal falle. |
| **`/goal`** | Modo autónomo persistente: el agente trabaja de corrido hasta cumplir el objetivo completo. | **Consume muchos tokens.** Solo para tareas largas y muy bien definidas que quieras dejar corriendo sin supervisión paso a paso. |
| **`/teamwork`** | Lanza varios subagentes en paralelo que se reparten el trabajo. | Proyectos grandes con tareas independientes (ej. migrar varios módulos a la vez). Cada subagente tiene su propio contexto aislado. |
| **`/browser`** | Abre y controla el navegador integrado para probar interfaces web o buscar información. | Para verificar una UI local o depurar en Chrome DevTools sin describir el fallo a mano. |
| **`/schedule`** o **`/automation`** | Programa una tarea recurrente (cron) o un temporizador único en segundo plano. | Tareas periódicas automatizadas (auditorías, resúmenes o comprobaciones). |
| **`/learn`** | Guarda una corrección o aprendizaje para futuras sesiones. | Cuando has tenido que corregir un comportamiento del agente y quieres que quede aprendido sin repetirlo. |
| **`/plugin`** | Gestiona o crea plugins (paquetes de skills, reglas y servidores MCP). | Al instalar integraciones externas o empaquetar tus propias reglas. |
| **`/context`** *(en CLI `agy`)* | Muestra cuánto contexto están ocupando las reglas, skills y el historial. | Para auditar qué está gastando tokens en la sesión activa. |

---

## 2. Menciones con `@` (El mayor ahorro en búsquedas)

Cuando dices *"revisa el servicio de usuarios"*, el agente gasta 2 o 3 llamadas buscando cómo se llama el archivo y dónde está. Si usas `@`, le inyectas la ruta directa en 1 solo turno:

* **`@archivo` o `@carpeta`:** adjunta el archivo o directorio exacto (ej. `@ProductService.java`).
* **`@regla`:** fuerza la carga de una regla concreta de `.agents/rules/` aunque su `trigger` sea manual o por decisión del modelo.
* **`@terminal`:** adjunta solo la salida de la terminal que te interesa (útil cuando falla un test que has ejecutado tú).
* **`@conversación`:** referencia una sesión anterior sin tener que copiar y pegar su contenido.

---

## 3. Atajos del editor vs. Chat lateral

No uses el chat lateral para todo: cada mensaje en el chat arrastra todo el historial de la sesión.

| Acción | Herramienta recomendada | Por qué ahorra tokens |
| :--- | :--- | :--- |
| Cambiar una función, renombrar variables, añadir un bloque Javadoc o corregir un tipo concreto | ** Selección en el editor + `Ctrl+I`** (Comando inline) | Solo envía al modelo las líneas seleccionadas y el archivo actual, **sin arrastrar el historial del chat**. |
| Completar líneas o imports repetitivos mientras escribes | **`Tab`** (Autocompletado / Supercomplete) | Latencia casi cero y no consume turnos de conversación. |
| Corregir un error marcado en rojo por el compilador o el linter | **Botón de acción rápida sobre el error** (*Diagnostic Auto-Fix*) | Envía únicamente el error exacto del lenguaje y la línea afectada. |
| Diseñar un módulo, tocar varios archivos o usar skills de Dev Codex | **Chat lateral** | Tiene acceso a `AGENTS.md`, reglas, skills y herramientas del proyecto. |

---

## 4. Frases de activación de Dev Codex

Tus skills en `.agents/skills/` se activan automáticamente cuando usas estas frases en el chat:

| Frase en el chat | Skill que se activa | Qué hace |
| :--- | :--- | :--- |
| `"iniciar proyecto"` / `"setup inicial"` | `iniciar-proyecto` | Hace la entrevista en 3 fases, rellena `AGENTS.md`, poda los stacks que no uses y crea el Hito Cero. |
| `"nueva unidad de trabajo"` / `"crear diseño"` | `unidad-trabajo` (Tipo A) | Crea la carpeta `docs/engineering/XXX-<nombre>/` y abre `01-diseno.md`. |
| `"nueva tarea rápida"` | `unidad-trabajo` (Tipo B) | Crea solo `00-tarea.md` para un bugfix, script o refactor pequeño. |
| `"pasa el testigo"` / `"prepara el handoff"` | `traspaso-sesion` | Resume la sesión en `HANDOFF.md` y te da el prompt listo para abrir una conversación limpia o cambiar de modelo. |

