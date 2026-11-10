---
name: redaccion-natural
description: Redacta, resume, acota y corrige memorias (TFG, TFC, TFM), análisis y propuestas imitando la voz del usuario y sin lenguaje artificial. Úsalo cuando el usuario pida "redactar apartado", "reducir texto", "resumir en un párrafo", "acotar extracto", "humanizar texto", "ajustar a mi estilo" o "calibrar voz".
---

# Redacción Natural y Adaptación a la Voz del Autor

Aplica siempre la regla `writing-standards`. Antes de escribir o editar, comprueba si existe `VOICE.md` en la raíz o en `docs/VOICE.md`.

## 1. Inicializar o calibrar la voz del autor
* **En un proyecto derivado nuevo (cuando aún no existe `VOICE.md` en la raíz):**
  1. Toma como base [`resources/VOICE.template.md`](./resources/VOICE.template.md), que ya contiene los rasgos de expresión y la muestra del autor del Codex.
  2. Pregunta únicamente los tres datos de contexto del documento (`{{DOC_TYPE}}`, `{{AUDIENCE}}` y si algún tribunal exige persona gramatical estricta en `{{GRAMMATICAL_PERSON}}`) y genera `VOICE.md` en la raíz del proyecto.
* **Si otro usuario adopta Dev Codex y quiere calibrar su propia voz desde cero:**
  1. Lee los párrafos pegados por el usuario en [`resources/VOICE.example.md`](./resources/VOICE.example.md).
  2. Extrae su estructura argumentativa, longitud de frase, persona gramatical, conectores reales y tratamiento de tecnicismos.
  3. Sobrescribe [`resources/VOICE.template.md`](./resources/VOICE.template.md) con ese perfil (corrigiendo erratas tipográficas de la muestra) y ajusta la regla `writing-standards` para no bloquear giros propios del autor.

## 2. Reducir o acotar un extracto (ej. "reduce a un párrafo")
Prohibido reescribir desde cero con tus propias palabras: cuando resumes libremente, borras la voz del usuario e introduces vocabulario de plantilla. Sigue el método de **compresión por poda**:

1. **Identificar el núcleo:** localiza la idea central que el párrafo debe responder y subraya los datos concretos (cifras, motivos reales, decisiones, nombres) que no pueden desaparecer.
2. **Podar sin parafrasear:**
   * Elimina primero repeticiones de la misma idea, frases introductorias vacías, incisos entre comas y ejemplos secundarios.
   * Conserva los sustantivos, verbos y giros exactos que escribió el usuario en las frases supervivientes.
3. **Coser con sus conectores:** une las oraciones resultantes usando únicamente puntuación (punto y seguido, dos puntos, punto y coma) o los conectores habituales del autor definidos en `VOICE.md`.
4. **Traducir jerga residual (si aplica):** si quedó algún tecnicismo duro impropio del lector objetivo, cámbialo por qué hace en la práctica usando palabras llanas.
5. **Verificar extensión y ritmo:**
   * Si pidió "en un párrafo", entrega un único bloque con una sola idea conductora (entre 4 y 6 líneas salvo que indique un límite de palabras exacto).
   * Lee el resultado buscando simetrías artificiales o palabras de la lista negra de `writing-standards` y elimínalas antes de responder.

## 3. Redactar un apartado nuevo desde notas o ideas sueltas
Cuando el usuario te dé un guion o puntos sueltos para redactar una sección de memoria o informe:
1. Lee antes la muestra real de `VOICE.md` y los dos párrafos anteriores del documento para mantener el tono y el hilo sin cortes bruscos.
2. Convierte cada punto del guion en hechos concretos: qué problema había, qué se decidió hacer, por qué se descartó la alternativa y cómo funciona ahora.
3. Escribe en prosa continua alternando frases cortas y medias. No conviertas el apartado en una lista de viñetas salvo que sea una enumeración estricta.
4. No añadas párrafo de introducción genérica (*"En el presente apartado se abordará..."*) ni párrafo de conclusión autocomplaciente (*"Gracias a esto se ha logrado un sistema robusto..."*). Empieza en el primer hecho y termina en el último dato.

## 4. Humanizar o limpiar un borrador previo
Si el usuario entrega un texto que suena robótico o recargado:
1. Sustituye las nominalizaciones (*"la implementación de la validación produce una reducción de errores"*) por sujeto y verbo activo (*"validar los datos al entrar evita errores"*).
2. Sustituye los conectores mecánicos de inicio de frase (*"Asimismo,"*, *"Por consiguiente,"*, *"Cabe destacar que"*) por enlace directo o por los conectores cotidianos del autor.
3. Cambia los adjetivos vagos (*"rápido, intuitivo, eficiente, escalable"*) por el hecho concreto que los demuestra, o bórralos si no hay dato.

