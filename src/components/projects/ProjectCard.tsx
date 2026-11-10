import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/lib/projects";
import { projectRoute } from "@/lib/routes";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TagList } from "@/components/ui/TagList";

interface ProjectCardProps {
  readonly project: PortfolioProject;
  readonly variant?: "featured" | "compact";
  readonly headingLevel?: "h2" | "h3";
}

function formatMetaSummary(project: PortfolioProject): string {
  const count = project.components.length;
  if (count > 0) {
    return `${count} subcomponente${count === 1 ? "" : "s"} · ${project.year}`;
  }
  return project.category ? `${project.category} · ${project.year}` : String(project.year);
}

/** Tarjeta de proyecto adaptable: destacada a ancho completo o compacta en rejilla multi-columna. */
export function ProjectCard({ project, variant = "featured", headingLevel = "h3" }: ProjectCardProps) {
  const HeadingTag = headingLevel;
  const metaSummary = formatMetaSummary(project);
  const previewLimits = project.limits?.slice(0, 4) ?? [];
  const previewComponents = project.components.slice(0, 6);
  const previewCapabilities =
    previewComponents.length === 0 ? (project.capabilities?.slice(0, 3) ?? []) : [];
  const hasAsideData =
    previewLimits.length > 0 || previewComponents.length > 0 || previewCapabilities.length > 0;

  if (variant === "featured") {
    return (
      <Link
        href={projectRoute(project.id)}
        className="group grid min-w-0 grid-cols-1 overflow-hidden rounded-2xl border border-portfolio-line bg-portfolio-panel/80 shadow-lg shadow-black/20 backdrop-blur-sm transition-colors hover:border-portfolio-accent/60 lg:grid-cols-[1.25fr_0.75fr]"
      >
        <div className="flex min-w-0 flex-col p-5 sm:p-8">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="flex w-full min-w-0 items-center gap-4 sm:w-auto sm:flex-1">
              <div className="shrink-0 rounded-xl border border-portfolio-line bg-portfolio-bg/80 p-1.5">
                <Image
                  src={project.logo}
                  alt={`Logo ${project.title}`}
                  width={56}
                  height={56}
                  className="rounded-lg"
                />
              </div>
              <div className="min-w-0 flex-1">
                {project.category ? (
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-portfolio-muted">
                    {project.category}
                  </p>
                ) : null}
                <HeadingTag className="mt-0.5 break-words text-xl font-semibold text-portfolio-text sm:text-2xl">
                  {project.title}
                </HeadingTag>
                <p className="mt-0.5 break-words text-sm text-portfolio-accent">{project.subtitle}</p>
              </div>
            </div>
            <div className="shrink-0">
              <StatusBadge status={project.status} />
            </div>
          </div>

          <p className="mt-5 max-w-[72ch] flex-1 break-words text-sm leading-relaxed text-portfolio-muted sm:text-base">
            {project.description}
          </p>

          <div className="mt-6">
            <TagList tags={project.tags} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-portfolio-line/80 pt-4">
            <span className="text-xs text-portfolio-muted">{metaSummary}</span>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-portfolio-accent transition-colors group-hover:text-portfolio-text">
              Explorar arquitectura
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </div>
        </div>

        {hasAsideData ? (
          <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-portfolio-line/80 bg-portfolio-panel-soft/50 p-5 sm:p-8 lg:border-l lg:border-t-0">
            {previewLimits.length > 0 ? (
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-portfolio-muted">
                  Resumen técnico
                </p>
                <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {previewLimits.map((spec) => (
                    <div
                      key={spec.label}
                      className="min-w-0 rounded-xl border border-portfolio-line/80 bg-portfolio-panel/70 px-3 py-2.5"
                    >
                      <dt className="truncate text-[11px] text-portfolio-muted">{spec.label}</dt>
                      <dd className="mt-0.5 truncate font-mono text-sm font-semibold text-portfolio-text">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {previewComponents.length > 0 ? (
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-portfolio-muted">
                  Piezas del sistema
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {previewComponents.map((component, index) => (
                    <li
                      key={component.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-portfolio-line/80 bg-portfolio-panel/70 px-2.5 py-1 text-xs text-portfolio-text/90"
                    >
                      <span className="font-mono text-[11px] text-portfolio-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{component.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : previewCapabilities.length > 0 ? (
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-portfolio-muted">
                  Capacidades clave
                </p>
                <ul className="mt-3 space-y-2">
                  {previewCapabilities.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-xs leading-relaxed text-portfolio-text/90 before:mt-1.5 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-portfolio-accent before:content-['']"
                    >
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </Link>
    );
  }

  return (
    <Link
      href={projectRoute(project.id)}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-portfolio-line bg-portfolio-panel/80 shadow-lg shadow-black/20 backdrop-blur-sm transition-colors hover:border-portfolio-accent/60"
    >
      <div className="flex items-start justify-between gap-3 border-b border-portfolio-line/80 bg-portfolio-panel-soft/50 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="shrink-0 rounded-xl border border-portfolio-line bg-portfolio-bg/80 p-1">
            <Image
              src={project.logo}
              alt={`Logo ${project.title}`}
              width={44}
              height={44}
              className="rounded-lg"
            />
          </div>
          <div className="min-w-0">
            <HeadingTag className="truncate text-lg font-semibold text-portfolio-text">{project.title}</HeadingTag>
            <p className="mt-0.5 truncate text-xs text-portfolio-accent sm:text-sm">
              {project.subtitle}
            </p>
          </div>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-5 flex-1 text-sm leading-relaxed text-portfolio-muted">
          {project.description}
        </p>

        <TagList tags={project.tags} />

        <div className="mt-5 flex items-center justify-between border-t border-portfolio-line/80 pt-4">
          <span className="text-xs text-portfolio-muted">{metaSummary}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-portfolio-accent transition-colors group-hover:text-portfolio-text">
            Ver proyecto
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
