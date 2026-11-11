/**
 * Ruta canónica de iconos del ecosistema SoriDev (fuera del repo).
 * Ver también `portfolio/AGENTS.md`.
 */
export const ICONS_SOURCE_DIR = "O:\\Soriyama.dev\\Icons";

/** Prefijo URL de iconos copiados a `public/tech/`. */
export const ICONS_PUBLIC_PREFIX = "/tech";

/**
 * Mapa etiqueta normalizada → archivo en `public/tech/`.
 * La clave es minúsculas, sin acentos opcionales, espacios simples.
 */
export const TECH_ICON_MAP: Record<string, string> = {
  "next.js": "nextjs.svg",
  nextjs: "nextjs.svg",
  react: "react.svg",
  typescript: "typescript.svg",
  "node.js": "nodejs-icon.svg",
  nodejs: "nodejs-icon.svg",
  docker: "Docker.svg",
  android: "android.svg",
  "api http": "api.svg",
  api: "api.svg",
  "tailwind css": "tailwindcss.svg",
  tailwind: "tailwindcss.svg",
  linux: "Linux.svg",
  javascript: "javascript.svg",
  html: "html-1.svg",
  css: "css-3.svg",
  github: "github-mark-white.svg",
  git: "git.svg",
  mysql: "mysql.svg",
  sql: "mysql.svg",
  postgresql: "PostgresSQL.svg",
  postgres: "PostgresSQL.svg",
  prisma: "prisma-svgrepo-com.svg",
  nestjs: "Nest.js.svg",
  "nest.js": "Nest.js.svg",
  capacitor: "Capacitor.svg",
  java: "java.png",
  spring: "Spring.svg",
  "spring boot": "Spring.svg",
  laravel: "laravel.svg",
  vite: "vitejs.svg",
  angular: "angular.svg",
  linkedin: "linkedin.svg",
  iot: "icons8-internet-de-las-cosas-100.png",
  mqtt: "mqtt-seeklogo.svg",
  "mqtt wss": "mqtt-seeklogo.svg",
  pocketbase: "pocketbase-seeklogo.svg",
  pwa: "pwa-icon.svg",
  agricultura: "icons8-planta-100.png",
  sensores: "icons8-sensor-iot-100-2.png",
  "c++": "cpp.png",
};

/** Normaliza una etiqueta para buscar en el mapa de iconos. */
export function normalizeTechTag(tag: string): string {
  return tag.trim().toLowerCase();
}

/** Devuelve la ruta pública del icono o null si no hay mapeo. */
export function getTechIconPath(tag: string): string | null {
  const file = TECH_ICON_MAP[normalizeTechTag(tag)];
  return file ? `${ICONS_PUBLIC_PREFIX}/${file}` : null;
}

/** Lista etiquetas sin icono registrado. */
export function getMissingTechIcons(tags: string[]): string[] {
  const unique = [...new Set(tags)];
  return unique.filter((tag) => getTechIconPath(tag) === null).sort();
}

/** Todas las etiquetas usadas en el catálogo de proyectos. */
export function collectProjectTechTags(
  projectList: { tags: string[]; components: { tags: string[] }[] }[],
): string[] {
  const tags = new Set<string>();
  for (const project of projectList) {
    project.tags.forEach((tag) => tags.add(tag));
    project.components.forEach((component) =>
      component.tags.forEach((tag) => tags.add(tag)),
    );
  }
  return [...tags].sort();
}
