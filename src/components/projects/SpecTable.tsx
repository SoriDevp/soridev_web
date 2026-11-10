import type { ProjectSpec } from "@/lib/projects";

interface SpecTableProps {
  readonly title: string;
  readonly specs: readonly ProjectSpec[];
  readonly headingLevel?: "h3" | "h4";
}

/** Tabla compacta de especificaciones técnicas públicas. */
export function SpecTable({ title, specs, headingLevel = "h3" }: SpecTableProps) {
  if (specs.length === 0) {
    return null;
  }

  const HeadingTag = headingLevel;

  return (
    <div>
      <HeadingTag className="mb-3 text-sm font-semibold uppercase tracking-wide text-portfolio-text">
        {title}
      </HeadingTag>
      <dl className="divide-y divide-portfolio-line rounded-xl border border-portfolio-line bg-portfolio-panel-soft/50">
        {specs.map((spec) => (
          <div
            key={`${spec.label}-${spec.value}`}
            className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-4"
          >
            <dt className="text-sm text-portfolio-muted">{spec.label}</dt>
            <dd className="text-sm font-medium text-portfolio-text">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
