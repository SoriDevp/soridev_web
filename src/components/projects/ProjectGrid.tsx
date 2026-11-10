import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCatalogFilter } from "@/components/projects/ProjectCatalogFilter";
import { getProjectCategories, projects } from "@/lib/projects";
import { projectsRoute } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

interface ProjectGridProps {
  readonly headingLevel?: "h1" | "h2";
  readonly showIntro?: boolean;
  readonly enableFilters?: boolean;
}

/** Sección escalable de proyectos a ancho completo (portada y `/proyectos`). */
export function ProjectGrid({
  headingLevel = "h1",
  showIntro = true,
  enableFilters = false,
}: ProjectGridProps) {
  const categories = getProjectCategories();
  const cardHeadingLevel = headingLevel === "h1" ? "h2" : "h3";

  return (
    <section
      id="proyectos"
      aria-label="Proyectos"
      className="w-full scroll-mt-24 border-b border-portfolio-line/60 py-12 sm:py-16"
    >
      <PageContainer>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            {headingLevel === "h1" ? (
              <h1 className="text-[clamp(1.75rem,1.25rem+1.6vw,2.6rem)] font-semibold tracking-tight text-portfolio-text">
                Proyectos
              </h1>
            ) : (
              <h2 className="text-[clamp(1.6rem,1.2rem+1.3vw,2.25rem)] font-semibold tracking-tight text-portfolio-text">
                Proyectos
              </h2>
            )}
            {showIntro ? (
              <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-portfolio-muted">
                {siteConfig.description}
              </p>
            ) : (
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-portfolio-muted sm:text-base">
                Sistemas y aplicaciones documentadas con su arquitectura, límites y decisiones técnicas.
              </p>
            )}
          </div>

          {!enableFilters ? (
            <Link
              href={projectsRoute}
              className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-portfolio-accent transition-colors hover:text-portfolio-text"
            >
              Ver catálogo completo ({projects.length})
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>

        {enableFilters ? (
          <ProjectCatalogFilter projects={projects} categories={categories} />
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="featured"
                headingLevel={cardHeadingLevel}
              />
            ))}
          </div>
        )}
      </PageContainer>
    </section>
  );
}
