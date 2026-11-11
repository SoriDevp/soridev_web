import type { PortfolioProject } from "@/lib/projects/types";

/**
 * Proyecto EMA — ficha pública alineada al monorepo (release V2.2.20 / central 2.2.6).
 * Lenguaje orientado a visitante; sin detalles de ramas internas.
 */
export const emaProject: PortfolioProject = {
  id: "ema",
  title: "EMA",
  subtitle: "Monitoreo ambiental para la agricultura",
  description:
    "Ecosistema IoT edge-first para monitorizar cultivos y automatizar el riego según humedad real del suelo, con supervisión remota, cuaderno de campo y tolerancia a redes rurales inestables.",
  logo: "/projects/ema/logo.webp",
  coverImage: "/projects/ema/logo.webp",
  category: "IoT y Hardware",
  featured: false,
  tags: ["IoT", "Agricultura", "MQTT", "PocketBase", "ESP32", "Next.js"],
  status: "beta",
  year: 2025,
  problem:
    "En explotaciones de mediana escala el riego suele depender de visitas presenciales o programadores horarios que ignoran la humedad real. Eso provoca sobre-riego, estrés hídrico y falta de visibilidad remota. Además, el campo impone WiFi inestable, CGNAT sin IP pública y sensores a batería que deben durar semanas.",
  solution:
    "EMA (Environmental Monitoring for Agriculture) concentra la inteligencia de actuación en una central ESP32 en el borde: nodos RF de ultra-bajo consumo (PCB nodo V2) miden humedad y batería, la central evalúa el riego de forma autónoma y publica telemetría por MQTT. La nube aporta históricos, mapa, cuaderno de campañas y control remoto sin bloquear al hardware.",
  capabilities: [
    "Telemetría de humedad de suelo, batería y clima en tiempo casi real",
    "Hasta diez zonas lógicas por central y cuatro salidas de riego físicas",
    "Riego automático por cultivo con cinco umbrales configurables",
    "Modo emergencia si la cobertura de sensores del campo cae por debajo del 50 %",
    "Cuaderno de campo: campañas abiertas, historial cerrado e informes",
    "Instalación guiada en campo (central o nodo) sin portátil",
    "Contadores de agua LoRaWAN (TTN) integrados en el mismo panel",
    "Control manual de relés, programador y temporizador desde el móvil",
    "Tolerancia a cortes de red: MQTT, cola offline en la central y persistencia asíncrona",
  ],
  limits: [
    { label: "Campos lógicos por central", value: "10" },
    { label: "Nodos RF", value: "20" },
    { label: "Relés físicos", value: "4 (K1–K4)" },
    { label: "Umbrales por cultivo", value: "5" },
    { label: "Batería nodo (0–100 %)", value: "3,50 V – 4,20 V" },
    { label: "Intervalo de sueño del nodo", value: "15 / 30 / 60 min" },
  ],
  architectureFlow: [
    {
      id: "flow-node",
      title: "EMA Node (PCB V2)",
      layer: "Sensor RF",
      summary:
        "Mide humedad de suelo y batería con reposo profundo (deep sleep) y transmite su trama en la ventana TDMA asignada.",
      protocolToNext: "Radiofrecuencia nRF24 (TDMA)",
      targetComponentId: "ema-node",
    },
    {
      id: "flow-central",
      title: "EMA Central (ESP32)",
      layer: "Controlador Edge",
      summary:
        "Agrega lecturas RF y clima local, decide el riego autónomo en el borde y encola telemetría ante cortes de red.",
      protocolToNext: "MQTT TLS / HTTP AP local",
      targetComponentId: "ema-central",
    },
    {
      id: "flow-instalador",
      title: "EMA Instalador",
      layer: "App Campo",
      summary:
        "Se conecta en local al AP del nodo o central para calibrar sondas, diagnosticar relés y aprovisionar credenciales.",
      protocolToNext: "Sincronización inicial",
      targetComponentId: "ema-instalador",
    },
    {
      id: "flow-worker",
      title: "EMA Worker",
      layer: "Ingesta y Reglas",
      summary:
        "Consume el broker MQTT y webhooks LoRaWAN (TTN), normaliza lecturas, persiste en base de datos y dispara riegos horarios.",
      protocolToNext: "REST + MQTT WSS",
      targetComponentId: "ema-worker",
    },
    {
      id: "flow-cloud",
      title: "EMA Cloud",
      layer: "PWA Operador",
      summary:
        "Panel web y móvil en tiempo real para supervisar humedad, accionar válvulas, gestionar el cuaderno de campo y ver mapas.",
      targetComponentId: "ema-cloud",
    },
  ],
  links: [
    {
      label: "Código en GitHub",
      url: "https://github.com/SoriDevp/proyecto_ema",
    },
    {
      label: "Dashboard en producción",
      url: "https://ema.soridev.com",
    },
  ],
  components: [
    {
      id: "ema-node",
      title: "EMA Node",
      subtitle: "Nodo de campo ESP8266 + nRF24 (PCB V2)",
      description:
        "Periférico autónomo junto a la sonda de humedad. No tiene IP en operación normal: toda la comunicación es por radiofrecuencia hacia la central. La variante de producción es el nodo V2 (A0 compartido, exclusividad D1/D2 y Power_Manager), con deep sleep entre ciclos. En campo admite un AP de calibración para la app instalador.",
      logo: "/projects/ema/logo.webp",
      tags: ["ESP8266", "C++", "nRF24", "Deep sleep", "Sensores"],
      status: "beta",
      highlights: [
        "Mide humedad de suelo y batería con secuencias ADC estables (A0 compartido; D1 y D2 nunca a la vez).",
        "Comparte el aire de radio con otros nodos: TDMA por slot y reintentos por ventana.",
        "Se empareja con la central desde el campo (bind RF / ACK).",
        "Modo admin local para calibrar seco/húmedo y diagnosticar salidas con la app instalador.",
        "La lectura de suelo no se distorsiona por la variación de voltaje de la batería (compensación ratiométrica desactivada tras validación en campo).",
      ],
      requirements: [
        "Mide humedad de suelo y batería en cada ciclo, con settle y media de muestras según hardware V2.",
        "Envía las lecturas a la central en su ventana de radio asignada.",
        "Recibe confirmación y el intervalo de reposo hasta la siguiente medición.",
        "Permite vinculación RF y calibración de humedad desde el móvil del técnico.",
        "Permanece en reposo profundo entre lecturas para alargar la autonomía.",
      ],
      specs: [
        { label: "Hardware", value: "Wemos D1 Mini, nRF24L01+, sonda capacitiva (PCB V2)" },
        { label: "Conectividad operación", value: "Solo RF (sin WiFi)" },
        { label: "Calibración / admin", value: "AP EMA-NODO-{ChipId}" },
        { label: "Slot TDMA", value: "10 s por nodo" },
        { label: "Sueño típico", value: "30 min (configurable por central)" },
      ],
    },
    {
      id: "ema-central",
      title: "EMA Central",
      subtitle: "Cerebro local ESP32",
      description:
        "Concentrador de campo que recibe nodos por RF, lee estación meteorológica (AHT20 + BMP280 con fallback BME280), ejecuta el motor de riego en el borde y publica telemetría y estado al broker MQTT (LAN o remoto con TLS/WSS). Incluye API HTTP en AP para la app instalador, sync de catálogo y cola offline ante cortes de red.",
      logo: "/projects/ema/logo.webp",
      tags: ["ESP32", "MQTT", "TLS/WSS", "Riego local", "API HTTP"],
      status: "beta",
      highlights: [
        "Hasta 20 nodos repartidos en hasta 10 zonas lógicas; 4 relés físicos.",
        "Decide el riego según la humedad media de cada zona, no de un solo sensor.",
        "Se configura en el terreno mediante AP WiFi local, sin internet.",
        "Mantiene la conexión con la nube de forma segura y se recupera ante cortes (cola RAM + flash).",
        "Controla válvulas en automático, manual y emergencia; acepta programador/temporizador desde la nube.",
        "Sincroniza reloj, identidad y catálogo de campos/cultivos con el panel remoto.",
      ],
      requirements: [
        "Registra y organiza los nodos RF que envían telemetría.",
        "Evalúa periódicamente si cada zona necesita riego según la humedad media.",
        "Detiene el riego y avisa si demasiados sensores de una zona dejan de responder.",
        "Aplica los umbrales de cada cultivo (estrés, óptimo, encharcamiento…).",
        "Publica lecturas, alertas y estado de relés por MQTT.",
        "Ofrece interfaz local al instalador (WiFi, MQTT, nodos).",
        "Ejecuta órdenes remotas: relé, modo automático/manual, sync.",
      ],
      specs: [
        { label: "Campos máximos", value: "10" },
        { label: "Nodos RF máximos", value: "20" },
        { label: "Relés físicos", value: "4" },
        { label: "AP instalación", value: "EMA-CENTRAL · 192.168.4.1" },
        { label: "MQTT remoto", value: "mqtt.soridev.com (TLS/WSS)" },
        { label: "Sensores locales", value: "AHT20 + BMP280/BME280" },
      ],
    },
    {
      id: "ema-cloud",
      title: "EMA Cloud",
      subtitle: "Dashboard remoto Next.js",
      description:
        "Interfaz de operación para el agricultor u operador remoto. Autenticación vía PocketBase; telemetría y comandos en vivo por MQTT WSS; cuaderno de campañas, mapa de finca, contadores de agua e históricos por REST. PWA instalable en el móvil.",
      url: "https://ema.soridev.com",
      logo: "/projects/ema/logo.webp",
      screenshots: [],
      tags: ["Next.js", "MQTT WSS", "PocketBase", "PWA", "Leaflet"],
      status: "beta",
      highlights: [
        "Inicio con estado de centrales, riego y clima local.",
        "Cuaderno: temporadas en curso, historial cerrado e informes exportables.",
        "Mapa de terrenos y nodos; catálogo de cultivos y campos.",
        "Relés en vivo, programador horario y temporizador.",
        "Acceso multi-usuario: cada operador solo ve sus instalaciones.",
      ],
      requirements: [
        "Cada usuario accede únicamente a las centrales que tiene registradas.",
        "Los mandos al campo van por MQTT en la nube, no por HTTP directo al dispositivo.",
        "Si una central está offline, la interfaz refleja el estado y limita acciones inseguras.",
        "El historial del cuaderno muestra campañas cerradas; las abiertas viven en «En curso».",
        "Combina datos en directo con histórico en PocketBase.",
      ],
      specs: [
        { label: "Producción", value: "ema.soridev.com" },
        { label: "Auth y datos", value: "PocketBase (pb.soridev.com)" },
        { label: "Tiempo real", value: "MQTT WSS" },
        { label: "Secciones", value: "Inicio, Campos, Cuaderno, Mapa, Cultivos, Opciones" },
      ],
    },
    {
      id: "ema-instalador",
      title: "EMA Instalador",
      subtitle: "App de aprovisionamiento en campo",
      description:
        "Cliente móvil Capacitor + Next.js usado en instalación. El técnico elige modo Central o Nodo: en central configura WiFi, MQTT y sync; en nodo calibra humedad y diagnostica salidas. Todo por HTTP al AP local, sin internet.",
      logo: "/projects/ema/logo.webp",
      tags: ["Capacitor", "Next.js", "HTTP local", "Android"],
      status: "beta",
      highlights: [
        "Selector Nodo | Central al inicio, con instrucciones de conexión al AP.",
        "Modo central: WiFi de campo, broker MQTT y comprobación de estado.",
        "Modo nodo: registro de ADC seco/húmedo y panel admin (D1/D2, batería, logs).",
        "No necesita PocketBase ni MQTT durante la instalación.",
        "Distribuida como APK Android para el técnico en finca.",
      ],
      requirements: [
        "Indica cómo unirse al AP de la central o del nodo.",
        "Comprueba la comunicación HTTP local antes de seguir.",
        "En central: WiFi STA y parámetros MQTT de producción o LAN.",
        "En nodo: calibración de suelo y diagnóstico eléctrico.",
        "Todo el proceso ocurre en local junto al hardware.",
      ],
      specs: [
        { label: "AP central", value: "http://192.168.4.1" },
        { label: "AP nodo", value: "EMA-NODO-{ChipId}" },
        { label: "Campos (vía cloud/sync)", value: "Hasta 10 por central" },
        { label: "Plataforma", value: "Android (Capacitor)" },
      ],
    },
    {
      id: "ema-worker",
      title: "EMA Worker",
      subtitle: "Puente MQTT → PocketBase",
      description:
        "Servicio Node.js que desacopla al firmware de la latencia HTTPS. Consume telemetría y estado MQTT, normaliza (incl. batería), asocia campañas, persiste en PocketBase, ejecuta programador/temporizador de relés y recibe uplinks TTN de contadores de agua.",
      logo: "/projects/ema/logo.webp",
      tags: ["Node.js", "TypeScript", "MQTT", "PocketBase", "TTN", "Docker"],
      status: "beta",
      responsibilities: [
        "Escucha telemetría y estado de las centrales en el broker.",
        "Valida mensajes y descarta los mal formados sin detener el servicio.",
        "Guarda lecturas de sensores, clima y eventos en PocketBase.",
        "Evita duplicados ante reintentos de red.",
        "Actualiza estado de relés y marca centrales online/offline.",
        "Ejecuta riegos programados y temporizadores vía MQTT.",
        "Ingiere contadores LoRaWAN (webhook TTN / Axioma).",
        "Supervisa su salud y termina de forma ordenada.",
      ],
      highlights: [
        "La central no escribe en la base de datos: el hardware no depende del servidor de datos.",
        "Normalización de batería alineada con el firmware (3,50–4,20 V).",
        "Programaciones según la zona horaria de la finca.",
        "Despliegue ligero en Docker junto a Mosquitto y PocketBase.",
      ],
      specs: [
        { label: "Entrada", value: "MQTT + webhook TTN" },
        { label: "Salida", value: "PocketBase + comandos MQTT" },
        { label: "Entorno", value: "Linux / Docker (Coolify)" },
        { label: "Rol", value: "Puente nube ↔ almacenamiento y automatismos" },
      ],
    },
  ],
};
