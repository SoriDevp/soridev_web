import Link from "next/link";
import { projectsRoute } from "@/lib/routes";

/** Enlace de retorno al catálogo de proyectos. */
export function BackToProjectsLink() {
  return (
    <Link
      href={projectsRoute}
      className="group mb-6 inline-flex min-h-10 items-center gap-3 rounded-full border border-portfolio-line bg-portfolio-panel/70 px-4 py-2 text-sm font-medium text-portfolio-text shadow-sm shadow-black/10 backdrop-blur-sm transition-colors hover:border-portfolio-accent/60 hover:bg-portfolio-panel"
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 items-center justify-center rounded-full bg-portfolio-panel-soft text-sm leading-none transition-transform group-hover:-translate-x-0.5 group-hover:bg-portfolio-accent/15 group-hover:text-portfolio-accent"
      >
        ←
      </span>
      <span>Todos los proyectos</span>
    </Link>
  );
}
