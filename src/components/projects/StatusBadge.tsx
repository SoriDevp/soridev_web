import type { ProjectStatus } from "@/lib/projects";
import { projectStatusLabel } from "@/lib/projects";

interface StatusBadgeProps {
  readonly status: ProjectStatus;
}

const STATUS_STYLES: Record<ProjectStatus, { badge: string; dot: string }> = {
  live: {
    badge: "border-portfolio-green/35 bg-portfolio-green/10 text-portfolio-green",
    dot: "bg-portfolio-green",
  },
  beta: {
    badge: "border-portfolio-accent/35 bg-portfolio-accent/10 text-portfolio-accent",
    dot: "bg-portfolio-accent",
  },
  development: {
    badge: "border-amber-400/35 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-400",
  },
  archived: {
    badge: "border-portfolio-line bg-portfolio-muted/10 text-portfolio-muted",
    dot: "bg-portfolio-muted",
  },
};

/** Badge de estado operativo con indicador visual y texto accesible. */
export function StatusBadge({ status }: StatusBadgeProps) {
  const label = projectStatusLabel(status);
  const style = STATUS_STYLES[status];
  const isAnimated = status === "live" || status === "beta";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${style.badge}`}
    >
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        {isAnimated ? (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-65 ${style.dot}`}
          />
        ) : null}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${style.dot}`} />
      </span>
      <span>{label}</span>
    </span>
  );
}
