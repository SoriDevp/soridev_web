import type { PortfolioProject } from "@/lib/projects";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectComponentCard } from "@/components/projects/ProjectComponentCard";
import { StatusBadge } from "@/components/projects/StatusBadge";

interface ProjectComponentsSectionProps {
  readonly project: PortfolioProject;
}

/** Lista de subcomponentes con índice responsive en móvil y sticky en escritorio cuando hay 2+ piezas. */
export function ProjectComponentsSection({ project }: ProjectComponentsSectionProps) {
  if (project.components.length === 0) {
    return null;
  }

  const showSidebarIndex = project.components.length >= 2;

  return (
    <section
      aria-label={`Subcomponentes de ${project.title}`}
      className="w-full py-10 sm:py-14"
    >
      <PageContainer>
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-portfolio-text sm:text-2xl">Subcomponentes</h2>
          <p className="mt-2 max-w-[68ch] text-sm text-portfolio-muted sm:text-base">
            Piezas que componen el ecosistema {project.title}: hardware, cloud, aplicaciones y servicios.
          </p>
        </div>

        <div
          className={
            showSidebarIndex
              ? "grid grid-cols-1 gap-6 sm:gap-8 xl:grid-cols-[270px_minmax(0,1fr)] xl:items-start xl:gap-10"
              : "grid grid-cols-1 gap-6 sm:gap-8"
          }
        >
          {showSidebarIndex ? (
            <aside className="min-w-0 xl:sticky xl:top-24">
              <nav
                aria-label="Índice de subcomponentes"
                className="rounded-2xl border border-portfolio-line bg-portfolio-panel/70 p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-portfolio-muted">
                  Arquitectura ({project.components.length})
                </p>
                <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-col xl:gap-1.5">
                  {project.components.map((component, index) => (
                    <li key={component.id} className="min-w-0">
                      <a
                        href={`#${component.id}`}
                        className="flex min-w-0 items-center justify-between gap-2.5 rounded-xl border border-portfolio-line/60 bg-portfolio-panel-soft/50 px-3 py-2.5 text-sm text-portfolio-muted transition-colors hover:border-portfolio-line hover:bg-portfolio-panel-soft hover:text-portfolio-text xl:border-transparent xl:bg-transparent xl:py-2"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0 font-mono text-xs font-semibold text-portfolio-accent">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate font-medium text-portfolio-text">
                            {component.title}
                          </span>
                        </span>
                        <span className="shrink-0">
                          <StatusBadge status={component.status} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          ) : null}

          <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
            {project.components.map((component, index) => (
              <ProjectComponentCard key={component.id} component={component} index={index} />
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
