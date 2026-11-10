import type { PortfolioProject } from "@/lib/projects";
import { DetailList } from "@/components/ui/DetailList";
import { PageContainer } from "@/components/layout/PageContainer";
import { SpecTable } from "@/components/projects/SpecTable";

interface ProjectOverviewSectionProps {
  readonly project: PortfolioProject;
}

/** Sección de arquitectura y contexto general del proyecto a ancho completo. */
export function ProjectOverviewSection({ project }: ProjectOverviewSectionProps) {
  const hasCapabilities = (project.capabilities?.length ?? 0) > 0;
  const hasLimits = (project.limits?.length ?? 0) > 0;

  return (
    <section
      aria-label={`Información general de ${project.title}`}
      className="w-full border-b border-portfolio-line/60 py-10 sm:py-12"
    >
      <PageContainer>
        <div className="rounded-2xl border border-portfolio-line bg-portfolio-panel/65 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-portfolio-text sm:text-2xl">
            Contexto y arquitectura
          </h2>

          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-portfolio-line/70 bg-portfolio-panel-soft/50 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-portfolio-accent">
                El problema
              </h3>
              <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-portfolio-muted sm:text-base">
                {project.problem}
              </p>
            </div>

            <div className="rounded-xl border border-portfolio-line/70 bg-portfolio-panel-soft/50 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-portfolio-accent">
                La solución
              </h3>
              <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-portfolio-muted sm:text-base">
                {project.solution}
              </p>
            </div>
          </div>

          {hasCapabilities || hasLimits ? (
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              {hasCapabilities && project.capabilities ? (
                <div className={hasLimits ? "lg:col-span-7" : "lg:col-span-12"}>
                  <DetailList title="Capacidades" items={project.capabilities} />
                </div>
              ) : null}
              {hasLimits && project.limits ? (
                <div className={hasCapabilities ? "lg:col-span-5" : "lg:col-span-12"}>
                  <SpecTable title="Límites y métricas" specs={project.limits} />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </PageContainer>
    </section>
  );
}
