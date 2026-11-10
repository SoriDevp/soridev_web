/** Ruta de inicio del portafolio (single page). */
export const homeRoute = "/" as const;

/** Listado de proyectos. */
export const projectsRoute = "/proyectos" as const;

/** Sección «Sobre mí». */
export const aboutRoute = "/sobre-mi" as const;

/** Página de contacto directo. */
export const contactRoute = "/contacto" as const;

/** Devuelve la ruta de detalle de un proyecto (persiste al recargar). */
export function projectRoute(id: string): `/proyectos/${string}` {
  return `/proyectos/${id}`;
}

/** Normaliza una ruta eliminando barras finales redundantes salvo `/`. */
export function normalizeRoutePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

/** Rutas con página propia en el build estático. */
export function getPublicRoutes(projectIds: string[]): string[] {
  return [
    homeRoute,
    projectsRoute,
    aboutRoute,
    contactRoute,
    ...projectIds.map((id) => projectRoute(id)),
  ];
}
