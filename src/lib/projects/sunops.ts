import type { PortfolioProject } from "@/lib/projects/types";

/**
 * Proyecto SunOps — ficha pública de nivel general (proyecto privado, sin enlace a repositorio).
 */
export const sunopsProject: PortfolioProject = {
  id: "sunops",
  title: "SunOps",
  subtitle: "Operaciones, mantenimiento técnico y certificación fotovoltaica",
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
    "Leaflet",
  ],
  status: "development",
  year: 2026,
  problem:
    "En el mantenimiento técnico fotovoltaico (O&M), los partes en papel, las mediciones eléctricas dispersas y la pérdida de fotografías complican la trazabilidad. Además, muchas cubiertas e instalaciones rurales carecen de cobertura móvil estable durante la inspección.",
  solution:
    "SunOps unifica el flujo en un monorepo modular con validación compartida de extremo a extremo: una app móvil offline-first para el técnico en campo, un backend REST con motor de generación de informes PDF y códigos QR, y un portal web público para verificar la autenticidad de cada certificado.",
  capabilities: [
    "App móvil offline-first diseñada para operar en cubiertas e instalaciones sin cobertura",
    "Checklists normativos y registro de mediciones eléctricas (Voc, Isc) con evidencias",
    "Firma digital in situ del técnico y del cliente directamente sobre el dispositivo",
    "Catálogo técnico precargado con paneles e inversores para agilizar altas en planta",
    "Generación automática de informes técnicos en PDF con código QR de verificación",
    "Visor web de verificación de autenticidad y mapa de instalaciones",
    "Arquitectura monorepo con tipos y esquemas de validación compartidos entre módulos",
  ],
  limits: [
    { label: "Arquitectura", value: "Monorepo pnpm" },
    { label: "App campo", value: "React + Capacitor" },
    { label: "API y PDF", value: "NestJS + Prisma" },
    { label: "Base de datos", value: "PostgreSQL" },
  ],
  links: [],
  components: [],
};

