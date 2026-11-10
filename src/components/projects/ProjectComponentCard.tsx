import Image from "next/image";
import type { ProjectComponent } from "@/lib/projects";
import { ComponentIndexBadge } from "@/components/projects/ComponentIndexBadge";
import { DetailList } from "@/components/ui/DetailList";
import { MediaGallery } from "@/components/projects/MediaGallery";
import { SpecTable } from "@/components/projects/SpecTable";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TagList } from "@/components/ui/TagList";

interface ProjectComponentCardProps {
  readonly component: ProjectComponent;
  readonly index: number;
}

/** Tarjeta de subcomponente adaptable a móvil y escritorio con índice ordinal, specs y medios. */
export function ProjectComponentCard({ component, index }: ProjectComponentCardProps) {
  const logo = component.logo ?? "/dibujo_soridev_corto.png";
  const hasScreenshots = (component.screenshots?.length ?? 0) > 0;
  const hasTechnicalBlocks =
    Boolean(component.responsibilities?.length) ||
    Boolean(component.requirements?.length) ||
    Boolean(component.highlights?.length) ||
    Boolean(component.specs?.length);

  return (
    <article
      id={component.id}
      className="min-w-0 scroll-mt-24 overflow-hidden rounded-2xl border border-portfolio-line bg-portfolio-panel/75 shadow-lg shadow-black/15"
    >
      <div className="border-b border-portfolio-line/80 bg-portfolio-panel-soft/45 p-4 sm:p-6">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="flex w-full min-w-0 items-start gap-3 sm:w-auto sm:flex-1 sm:items-center sm:gap-4">
            <ComponentIndexBadge index={index} />
            <div className="hidden shrink-0 rounded-xl border border-portfolio-line bg-portfolio-bg/75 p-1 sm:block">
              <Image
                src={logo}
                alt={`Logo ${component.title}`}
                width={44}
                height={44}
                className="rounded-lg"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg font-semibold text-portfolio-text sm:text-xl">
                {component.title}
              </h3>
              <p className="mt-0.5 break-words text-sm text-portfolio-accent">{component.subtitle}</p>
            </div>
          </div>
          <div className="shrink-0">
            <StatusBadge status={component.status} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-x-6 lg:gap-y-5">
        <p className="min-w-0 max-w-[72ch] break-words text-sm leading-relaxed text-portfolio-muted sm:text-base">
          {component.description}
        </p>

        <div className="min-w-0 lg:col-span-2">
          <TagList tags={component.tags} />
        </div>

        {component.url ? (
          <a
            href={component.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 w-full max-w-full items-center justify-center gap-2 rounded-full border border-portfolio-accent/40 bg-portfolio-accent/10 px-4 py-2 text-sm font-medium text-portfolio-accent transition-colors hover:border-portfolio-accent hover:text-portfolio-text sm:w-auto sm:justify-self-start lg:col-start-2 lg:row-start-1 lg:justify-self-end"
          >
            <span className="truncate">Abrir {component.url.replace(/^https?:\/\//, "")}</span>
            <span aria-hidden="true" className="shrink-0">
              ↗
            </span>
          </a>
        ) : null}
      </div>

      {hasTechnicalBlocks ? (
        <div className="grid grid-cols-1 gap-6 border-t border-portfolio-line/80 bg-portfolio-panel-soft/40 p-4 sm:gap-8 sm:p-6 lg:grid-cols-2">
          {component.responsibilities ? (
            <DetailList title="Rol en el sistema" items={component.responsibilities} headingLevel="h4" />
          ) : null}
          {component.requirements ? (
            <DetailList title="Funcionamiento" items={component.requirements} headingLevel="h4" />
          ) : null}
          {component.highlights ? (
            <DetailList title="Destacados" items={component.highlights} headingLevel="h4" />
          ) : null}
          {component.specs ? (
            <SpecTable title="Especificaciones" specs={component.specs} headingLevel="h4" />
          ) : null}
        </div>
      ) : null}

      {hasScreenshots ? (
        <div className="border-t border-portfolio-line/80 bg-portfolio-panel-soft/40 p-4 sm:p-6">
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-portfolio-text">
            Capturas
          </h4>
          <MediaGallery screenshots={component.screenshots} fallbackLogo={logo} title={component.title} />
        </div>
      ) : null}
    </article>
  );
}
