import type { ProjectSpec } from "@/lib/projects";

interface SpecTableProps {
  readonly title: string;
  readonly specs: readonly ProjectSpec[];
  readonly headingLevel?: "h3" | "h4";
}

/** Tabla compacta de especificaciones técnicas públicas adaptable a pantallas estrechas. */
export function SpecTable({ title, specs, headingLevel = "h3" }: SpecTableProps) {
  if (specs.length === 0) {
    return null;
  }

  const HeadingTag = headingLevel;

  return (
    <div className="min-w-0">
      <HeadingTag className="mb-3 text-sm font-semibold uppercase tracking-wide text-portfolio-text">
        {title}
      </HeadingTag>
      <dl className="divide-y divide-portfolio-line overflow-hidden rounded-xl border border-portfolio-line bg-portfolio-panel-soft/50">
        {specs.map((spec) => (
          <div
            key={`${spec.label}-${spec.value}`}
            className="grid grid-cols-1 gap-1 px-3.5 py-2.5 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-4 sm:px-4 sm:py-3"
          >
            <dt className="min-w-0 break-words text-xs font-medium text-portfolio-muted sm:text-sm sm:font-normal">
              {spec.label}
            </dt>
            <dd className="min-w-0 break-words text-sm font-medium text-portfolio-text">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
