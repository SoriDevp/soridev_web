import Image from "next/image";
import type { PortfolioProject } from "@/lib/projects";
import { BackToProjectsLink } from "@/components/projects/BackToProjectsLink";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TagList } from "@/components/ui/TagList";

interface ProjectDetailHeroProps {
  readonly project: PortfolioProject;
}

/** Cabecera del detalle de proyecto a ancho completo con retorno, resumen y accesos. */
export function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  return (
    <section className="w-full border-b border-portfolio-line/60 py-8 sm:py-12">
      <PageContainer>
        <BackToProjectsLink />

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex w-full min-w-0 items-center gap-4 sm:w-auto sm:flex-1 sm:gap-5">
            <div className="shrink-0 rounded-2xl border border-portfolio-line bg-portfolio-panel/80 p-1.5">
              <Image
                src={project.logo}
                alt={`Logo ${project.title}`}
                width={68}
                height={68}
                className="rounded-xl"
                priority
              />
            </div>
            <div className="min-w-0 flex-1">
              {project.category ? (
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-portfolio-muted">
                  {project.category} · {project.year}
                </p>
              ) : null}
              <h1 className="mt-1 break-words text-[clamp(1.85rem,1.35rem+1.8vw,3rem)] font-semibold tracking-tight text-portfolio-text">
                {project.title}
              </h1>
              <p className="mt-1 break-words text-base text-portfolio-accent sm:text-lg">
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <StatusBadge status={project.status} />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 space-y-5">
            <p className="max-w-[74ch] break-words text-base leading-relaxed text-portfolio-muted">
              {project.description}
            </p>
            <TagList tags={project.tags} />
          </div>

          {project.links.length > 0 ? (
            <div className="flex flex-wrap gap-3 lg:shrink-0">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-full border border-portfolio-line bg-portfolio-panel/75 px-4 py-2 text-sm font-medium text-portfolio-text transition-colors hover:border-portfolio-accent hover:text-portfolio-accent"
                >
                  <span className="truncate">{link.label}</span>
                  <span aria-hidden="true" className="shrink-0">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </PageContainer>
    </section>
  );
}
