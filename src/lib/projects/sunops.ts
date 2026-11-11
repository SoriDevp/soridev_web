import type { PortfolioProject } from "@/lib/projects/types";

/**
 * Proyecto SunOps — ficha pública de nivel general (proyecto privado, sin enlace a repositorio).
 */
export const sunopsProject: PortfolioProject = {
  id: "sunops",
  title: "SunOps",
  subtitle: "Operaciones y mantenimiento técnico fotovoltaico",
  description:
    "Plataforma multiplataforma para instaladores y empresas de mantenimiento solar (O&M). Digitaliza intervenciones preventivas y correctivas desde el trabajo en campo offline hasta la emisión de informes PDF certificados con verificación QR.",
  logo: "/projects/sunops/logo.webp",
  coverImage: "/projects/sunops/logo.webp",
  category: "Web y Apps",
  featured: true,
  tags: [
    "TypeScript",
    "React",
    "Capacitor",
    "Android",
    "NestJS",
    "Prisma",
    "PostgreSQL",
    "Tailwind CSS",
  ],
  status: "development",
  year: 2026,
  problem:
    "En el mantenimiento técnico fotovoltaico (O&M), los partes en papel, las mediciones eléctricas dispersas y la pérdida de fotografías complican la trazabilidad. Además, muchas cubiertas e instalaciones rurales carecen de cobertura móvil estable durante la inspección.",
  solution:
    "SunOps unifica el flujo en un monorepo modular con validación compartida de extremo a extremo: una web administrativa desde la que la empresa da de alta clientes e instalaciones, programa las intervenciones y emite los informes; una app móvil offline-first para el técnico en campo; un backend REST con motor PDF y sellado QR; y un portal público para verificar la autenticidad de cada certificado.",
  capabilities: [
    "Panel web administrativo para gestión de clientes, alta de instalaciones, planificación de órdenes y emisión de informes",
    "App móvil offline-first diseñada para operar en cubiertas e instalaciones sin cobertura",
    "Checklists normativos y registro de mediciones eléctricas (Voc, Isc) con evidencias",
    "Firma digital in situ del técnico y del cliente directamente sobre el dispositivo",
    "Catálogo técnico precargado con paneles e inversores para agilizar altas en planta",
    "Generación automática de informes técnicos en PDF con código QR de verificación",
    "Visor web público de verificación de autenticidad y mapa de instalaciones",
    "Arquitectura monorepo con tipos y esquemas de validación compartidos entre módulos",
  ],
  limits: [
    { label: "Arquitectura", value: "Monorepo pnpm (5 piezas)" },
    { label: "Gestión y planificación", value: "Web Admin (clientes, plantas, O&M)" },
    { label: "Operación en campo", value: "100 % Offline-first + cola sync" },
    { label: "Entregable técnico", value: "PDF certificado + firma + QR" },
    { label: "Contratos de datos", value: "Tipado y validación E2E compartida" },
    { label: "Código fuente", value: "Privado (producto comercial)" },
  ],
  architectureFlow: [
    {
      id: "flow-admin",
      title: "SunOps Web Admin",
      layer: "Planificación y Emisión",
      summary:
        "Alimenta la cuenta con clientes e instalaciones, programa las intervenciones para los técnicos y, al finalizar el trabajo, revisa y emite los informes PDF.",
      protocolToNext: "Órdenes de trabajo asignadas",
      targetComponentId: "sunops-admin",
    },
    {
      id: "flow-mobile",
      title: "SunOps Mobile",
      layer: "Trabajo en campo",
      summary:
        "El técnico descarga sus órdenes asignadas y registra checklists, mediciones (Voc, Isc), fotos y firmas en local sin depender de cobertura.",
      protocolToNext: "Sync REST (Shared Contracts)",
      targetComponentId: "sunops-mobile",
    },
    {
      id: "flow-api",
      title: "SunOps API & Motor PDF",
      layer: "Backend y Certificación",
      summary:
        "Recibe el parte sincronizado, persiste los datos en PostgreSQL (Prisma) y genera el informe técnico en PDF sellado con un identificador QR único.",
      protocolToNext: "Informe PDF + Código QR",
      targetComponentId: "sunops-api",
    },
    {
      id: "flow-verify",
      title: "SunOps Verify",
      layer: "Auditoría Pública",
      summary:
        "Cualquier cliente final, aseguradora o auditor escanea el QR del documento para comprobar en tiempo real la autenticidad e integridad del certificado.",
      targetComponentId: "sunops-verify",
    },
  ],
  links: [],
  components: [
    {
      id: "sunops-admin",
      title: "SunOps Web Admin",
      subtitle: "Panel administrativo de clientes, plantas e informes",
      description:
        "Aplicación web de gestión operativa desde la que la empresa instaladora o mantenedora administra su cartera de clientes, da de alta las plantas fotovoltaicas con su inventario, programa las intervenciones preventivas o correctivas y emite los informes técnicos una vez sincronizado el trabajo de campo.",
      logo: "/projects/sunops/logo.webp",
      tags: ["React", "TypeScript", "Tailwind CSS", "Backoffice", "Planificación", "Mapas"],
      status: "development",
      responsibilities: [
        "Registra clientes, ubicaciones de plantas, strings y catálogo de paneles e inversores instalados.",
        "Planifica y asigna órdenes de mantenimiento (preventivo y correctivo) a los técnicos de campo.",
        "Recibe los partes cerrados desde la app móvil con sus mediciones, fotografías y firmas.",
        "Supervisa, genera y descarga los informes oficiales en PDF listos para entregar al titular.",
        "Visualiza el parque de instalaciones en mapa y el historial de intervenciones por planta.",
      ],
      highlights: [
        "Centro de mando que inicia y cierra el ciclo operativo de cada mantenimiento.",
        "Trazabilidad completa desde que se programa la orden hasta que se emite el certificado PDF.",
        "Gestión multi-instalación con historial de anomalías y mediciones eléctricas.",
      ],
      specs: [
        { label: "Rol en el flujo", value: "Origen de datos, programación y emisión" },
        { label: "Usuarios", value: "Responsables O&M, oficina técnica y gestores" },
        { label: "Módulos clave", value: "Clientes, Instalaciones, Agenda O&M, Informes" },
        { label: "Entorno", value: "Web SPA conectada a SunOps API" },
      ],
    },
    {
      id: "sunops-mobile",
      title: "SunOps Mobile",
      subtitle: "App de campo offline-first (React + Capacitor)",
      description:
        "Aplicación móvil para técnicos de operación y mantenimiento fotovoltaico (O&M). Permite ejecutar revisiones preventivas y correctivas íntegras sin conexión a internet, almacenando mediciones eléctricas, fotografías y firmas en local hasta recuperar cobertura.",
      logo: "/projects/sunops/logo.webp",
      tags: ["React", "TypeScript", "Capacitor", "Android", "Offline-first", "Tailwind CSS"],
      status: "development",
      highlights: [
        "Persistencia local de partes de trabajo, checklists y adjuntos fotográficos.",
        "Cola de sincronización diferida con reintentos cuando el dispositivo recupera red.",
        "Captura de firma manuscrita del técnico y del cliente sobre pantalla táctil.",
        "Selector ágil de inversores y módulos solares a partir de catálogo local precargado.",
      ],
      requirements: [
        "Registra tensiones en vacío (Voc), corrientes de cortocircuito (Isc) y estado térmico.",
        "Guarda evidencias visuales asociadas a cada punto de inspección o incidencia.",
        "Bloquea el cierre del parte si faltan mediciones obligatorias o firmas.",
        "Sincroniza el parte cerrado con el servidor central sin pérdida de datos.",
      ],
      specs: [
        { label: "Plataforma destino", value: "Android (APK vía Capacitor)" },
        { label: "Conectividad en planta", value: "Offline / Online híbrido" },
        { label: "Interfaz", value: "Adaptada a uso en exterior y una mano" },
        { label: "Datos en campo", value: "Checklists, Voc/Isc, fotos y firmas" },
      ],
    },
    {
      id: "sunops-api",
      title: "SunOps API & Motor PDF",
      subtitle: "Backend modular NestJS + Prisma",
      description:
        "Servicio central que gestiona instalaciones, clientes, catálogo de equipos, recepción de partes sincronizados y emisión de certificados técnicos. Incorpora un motor de composición de documentos PDF con código QR de verificación.",
      logo: "/projects/sunops/logo.webp",
      tags: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "PDF", "REST API"],
      status: "development",
      responsibilities: [
        "Expone endpoints REST protegidos para sincronizar partes e inventario desde la app móvil.",
        "Valida la integridad de las mediciones, evidencias y firmas recibidas.",
        "Genera el informe técnico en PDF con maquetación estandarizada y sello de tiempo.",
        "Incrusta en cada informe un código QR único vinculado al registro de verificación.",
        "Gestiona el modelo relacional de plantas, inversores, strings e historial de intervenciones.",
      ],
      highlights: [
        "Arquitectura modular por dominios (instalaciones, partes, catálogo, verificación).",
        "Generación determinista de informes PDF listos para entrega al titular de la planta.",
        "Consultas tipadas y migraciones versionadas sobre PostgreSQL mediante Prisma.",
      ],
      specs: [
        { label: "Framework", value: "NestJS (Node.js + TypeScript)" },
        { label: "ORM y base de datos", value: "Prisma + PostgreSQL" },
        { label: "Salida documental", value: "PDF normativo con QR" },
        { label: "Autenticación", value: "JWT por rol de operador/técnico" },
      ],
    },
    {
      id: "sunops-verify",
      title: "SunOps Verify",
      subtitle: "Visor público de verificación QR de certificados",
      description:
        "Portal público de consulta que permite a titulares de plantas, aseguradoras o auditores comprobar la autenticidad de cualquier informe técnico emitido escaneando su código QR.",
      logo: "/projects/sunops/logo.webp",
      tags: ["React", "TypeScript", "Tailwind CSS", "Verificación QR"],
      status: "development",
      highlights: [
        "Consulta instantánea del estado y metadatos del certificado mediante token QR.",
        "Confirmación de fecha de intervención, instalación, técnico responsable y firma registrada.",
        "Acceso directo sin registro para facilitar auditorías externas.",
      ],
      requirements: [
        "Resuelve la ruta pública del QR sin exponer datos privados de otros clientes.",
        "Muestra si el certificado coincide con un parte oficial cerrado e inalterado.",
        "Permite descargar o visualizar el resumen validado desde cualquier navegador móvil.",
      ],
      specs: [
        { label: "Acceso verificación", value: "Público mediante URL/QR único" },
        { label: "Datos expuestos", value: "Metadatos de validez, fecha y planta" },
        { label: "Diseño", value: "Responsive (móvil y escritorio)" },
      ],
    },
    {
      id: "sunops-contracts",
      title: "SunOps Shared Contracts",
      subtitle: "Esquemas y tipos compartidos en el monorepo",
      description:
        "Paquete interno del workspace pnpm que centraliza las interfaces TypeScript, estados de intervención, catálogos base y reglas de validación. Garantiza que la Web Admin, la app móvil, la API y el visor hablen el mismo contrato sin duplicar lógica.",
      logo: "/projects/sunops/logo.webp",
      tags: ["TypeScript", "pnpm Workspaces", "Arquitectura", "Validación"],
      status: "development",
      responsibilities: [
        "Define los DTOs y esquemas de validación para clientes, instalaciones, partes y mediciones.",
        "Unifica enumerados de estados de orden, tipos de anomalía y categorías de equipamiento solar.",
        "Evita divergencias entre la orden creada en Web Admin, el parte offline en Mobile y la API.",
      ],
      highlights: [
        "Fuente única de verdad para todo el monorepo.",
        "Detección en tiempo de compilación de cualquier cambio incompatible entre clientes y servidor.",
      ],
      specs: [
        { label: "Gestor de paquetes", value: "pnpm workspaces" },
        { label: "Consumidores", value: "Web Admin, Mobile, API y Verify" },
        { label: "Tipado", value: "TypeScript estricto" },
      ],
    },
  ],
};

