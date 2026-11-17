/** Configuración global del sitio (metadatos, autor y enlaces de contacto). */
export const siteConfig = {
  brand: "SoriDev",
  name: "SoriDev",
  title: "SoriDev — Esteban Calo | Desarrollador de Software",
  description:
    "Portfolio de Esteban Calo: desarrollo de aplicaciones web, móviles y APIs con Java, Spring, React, TypeScript y Node.js, respaldado por experiencia previa en sistemas energéticos y generación de energía.",
  domain: "soridev.com",
  contactEmail: "contacto@soridev.com",
  logo: "/dibujo_soridev_1.svg",
  icon: "/favicon.ico",
  links: {
    github: "https://github.com/SoriDevp",
    linkedin: "https://www.linkedin.com/in/estebancalo",
    email: "mailto:contacto@soridev.com?subject=Contacto%20desde%20soridev.com",
  },
} as const;
