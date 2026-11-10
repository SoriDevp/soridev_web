---
trigger: model_decision
description: "Aplica al redactar, resumir, acotar, corregir o reescribir memorias (TFG, TFC, TFM), informes, análisis, propuestas o cualquier documento en prosa para lectura humana."
---

# Estándares de Redacción Humana y Natural

## Fidelidad a la voz del autor
* Si existe `VOICE.md` en la raíz o en `docs/`, aplica su persona gramatical, registro, longitud de frase y conectores preferidos.
* Al editar, resumir o acotar un texto escrito por el usuario, conserva su léxico (sus verbos, sustantivos y giros). Prohibido "elevar" el registro o sustituir palabras sencillas por sinónimos de diccionario si el original no los usa.
* Respeta la persona gramatical elegida en el documento (primera del plural, primera del singular o impersonal con "se") sin mezclarla entre párrafos.

## Claridad y traducción de tecnicismos
* Adapta el nivel técnico al lector del documento:
  * **Lector general, cliente o tribunal no especialista:** explica qué hace el sistema y qué problema resuelve en el mundo real antes de nombrar la pieza técnica. Sustituye la jerga de implementación por su efecto práctico (*"guardar temporalmente las consultas repetidas"* en lugar de *"capa de caché con TTL"*).
  * **Anexo o apartado técnico:** usa el término exacto, pero preséntalo la primera vez unido a su función en una frase llana.
* Prefiere verbos de acción concretos (*guardar, filtrar, enviar, calcular, fallar*) frente a sustantivaciones abstractas (*la realización del almacenamiento, la optimización del procesamiento*).

## Ritmo y estructura de párrafo
* Alterna la longitud de las oraciones según el perfil del autor: abre el párrafo o la idea con una frase corta/media (10-18 palabras) y desarrolla la cadena de causas, mecanismos y consecuencias en oraciones explicativas más amplias, evitando que todas las frases midan lo mismo.
* Un párrafo desarrolla una sola idea central. En memorias e informes prefiere la prosa continua; usa listas con viñetas solo para enumeraciones reales de elementos, requisitos o pasos, nunca como muleta para no redactar.
* Al condensar o reducir un extracto a un párrafo, aplica **compresión por poda** (eliminar incisos y repeticiones conservando las frases, conectores y cifras del autor) en lugar de reescribir desde cero.

## Giros prohibidos (tics de IA)
Los conectores listados como propios en `VOICE.md` (como *"Además"*, *"Por otro lado"*, *"Por otra parte"*, *"De esta forma"*, *"debido a"*, *"por lo que conlleva a"*) tienen prioridad y están permitidos. Quedan prohibidos los tics artificiales ajenos al autor:
* **Arranques de plantilla:** *"Asimismo"*, *"En este sentido"*, *"Cabe destacar"*, *"Cabe señalar"*, *"Es importante señalar"*, *"En el ámbito de"*, *"En el panorama actual"*, *"Sin lugar a dudas"*.
* **Fórmulas binarias artificiales:** *"No solo X, sino también Y"*, *"Tanto X como Y resultan fundamentales para..."*.
* **Cierres grandilocuentes o vacíos:** *"...contribuyendo al éxito de..."*, *"...garantizando una experiencia fluida y sin fisuras"*, *"...marcando un antes y un después"*.
* **Adjetivos y adverbios comodín:** *crucial, fundamental, esencial, exhaustivo, integral, holístico, robusto, transparente, sin fisuras, eficazmente, significativamente* (salvo en sentido estadístico estricto).
* **Falsos cierres de sección:** no termines cada apartado con un párrafo que resuma o elogie lo que acabas de explicar; cierra con el último dato, estimación o hecho relevante.

