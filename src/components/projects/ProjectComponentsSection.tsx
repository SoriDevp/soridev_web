import type { PortfolioProject } from "@/lib/projects";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectComponentCard } from "@/components/projects/ProjectComponentCard";
import { ProjectComponentsNav } from "@/components/projects/ProjectComponentsNav";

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
              <ProjectComponentsNav components={project.components} />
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
