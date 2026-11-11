/** Estado operativo visible en tarjetas y badges. */
export type ProjectStatus = "live" | "beta" | "development" | "archived";

/** Categoría funcional para organizar y filtrar el catálogo de proyectos. */
export type ProjectCategory =
  | "IoT y Hardware"
  | "Backend y API"
  | "Web y Apps"
  | "Herramientas";

/** Imagen o captura asociada a un subcomponente. */
export interface ProjectMedia {
  src: string;
  alt: string;
  caption?: string;
}

/** Par clave-valor para especificaciones técnicas públicas. */
export interface ProjectSpec {
  label: string;
  value: string;
}

/** Enlace externo de documentación o demo. */
export interface ProjectLink {
  label: string;
  url: string;
}

/** Nodo dentro del diagrama interactivo de flujo de arquitectura. */
export interface ProjectArchitectureNode {
  readonly id: string;
  readonly title: string;
  readonly layer: string;
  readonly summary: string;
  /** Protocolo o contrato hacia el siguiente eslabón del flujo. */
  readonly protocolToNext?: string;
  /** ID del subcomponente asociado para navegación directa (#id). */
  readonly targetComponentId?: string;
}

/** Pieza de un ecosistema (firmware, cloud, app, etc.). */
export interface ProjectComponent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url?: string;
  logo?: string;
  screenshots?: ProjectMedia[];
  tags: string[];
  status: ProjectStatus;
  /** Puntos destacados para la ficha pública. */
  highlights?: string[];
  /** Responsabilidades del servicio o módulo (p. ej. worker). */
  responsibilities?: string[];
  /** Requisitos o capacidades funcionales resumidos (p. ej. central). */
  requirements?: string[];
  /** Especificaciones técnicas en formato tabla. */
  specs?: ProjectSpec[];
}

/** Proyecto principal del portafolio; soporta desde apps simples hasta ecosistemas multi-componente. */
export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  logo: string;
  coverImage?: string;
  category?: ProjectCategory;
  featured?: boolean;
  tags: string[];
  status: ProjectStatus;
  year: number;
  components: ProjectComponent[];
  /** Explicación ampliada del problema que resuelve el sistema. */
  problem: string;
  /** Enfoque de la solución y arquitectura aplicada. */
  solution: string;
  /** Capacidades visibles para el visitante del portafolio. */
  capabilities?: string[];
  /** Límites o métricas clave del sistema. */
  limits?: ProjectSpec[];
  /** Flujo interactivo de arquitectura de extremo a extremo. */
  architectureFlow?: readonly ProjectArchitectureNode[];
  /** Enlaces a documentación pública o repositorios de portfolio. */
  links: ProjectLink[];
}
