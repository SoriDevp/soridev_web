import { emaProject } from "@/lib/projects/ema";
import { sunopsProject } from "@/lib/projects/sunops";
import type { PortfolioProject, ProjectCategory, ProjectStatus } from "@/lib/projects/types";

export type {
  PortfolioProject,
  ProjectArchitectureNode,
  ProjectCategory,
  ProjectComponent,
  ProjectLink,
  ProjectMedia,
  ProjectSpec,
  ProjectStatus,
} from "@/lib/projects/types";

/** Catálogo de proyectos del portafolio. */
export const projects: PortfolioProject[] = [sunopsProject, emaProject];

/** Etiqueta legible para el estado del proyecto o subcomponente. */
export function projectStatusLabel(status: ProjectStatus): string {
  switch (status) {
    case "live":
      return "En producción";
    case "beta":
      return "En pruebas";
    case "development":
      return "En desarrollo";
    case "archived":
      return "Archivado";
  }
}

/** Devuelve un proyecto por su identificador de ruta. */
export function getProjectById(id: string): PortfolioProject | undefined {
  return projects.find((project) => project.id === id);
}

/** Lista de identificadores para generación estática de rutas. */
export function getAllProjectIds(): string[] {
  return projects.map((project) => project.id);
}

/** Devuelve los proyectos destacados; si no hay ninguno marcado, usa el primero. */
export function getFeaturedProjects(): PortfolioProject[] {
  const featured = projects.filter((project) => project.featured);
  if (featured.length > 0) {
    return featured;
  }
  return projects.slice(0, 1);
}

/** Lista ordenada de categorías presentes en el catálogo. */
export function getProjectCategories(): ProjectCategory[] {
  const categories = new Set<ProjectCategory>();
  for (const project of projects) {
    if (project.category) {
      categories.add(project.category);
    }
  }
  return [...categories];
}
