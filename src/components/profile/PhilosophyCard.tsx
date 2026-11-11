import type { PhilosophyIcon, PhilosophyPillar } from "@/lib/about";

interface PhilosophyCardProps {
  readonly pillar: PhilosophyPillar;
  readonly headingLevel?: "h3" | "h4";
}

function PillarSvg({ icon }: { readonly icon: PhilosophyIcon }) {
  switch (icon) {
    case "challenge":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4.5 13.5h6L9.5 22l9.5-12h-6L13 2z" />
        </svg>
      );
    case "growth":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 7-7M15 8h5v5" />
        </svg>
      );
    case "diagnostics":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-5 w-5" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path strokeLinecap="round" d="M16 16l4.5 4.5M8.5 11h5M11 8.5v5" />
        </svg>
      );
    case "integrity":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
      );
  }
}

/** Tarjeta de un pilar de la filosofía de trabajo con icono SVG monocromo. */
export function PhilosophyCard({ pillar, headingLevel = "h4" }: PhilosophyCardProps) {
  const HeadingTag = headingLevel;

  return (
    <article className="portfolio-card-interactive group flex h-full flex-col rounded-2xl border border-portfolio-line bg-portfolio-panel/65 p-5 sm:p-6">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-portfolio-accent/35 bg-portfolio-accent/10 text-portfolio-accent transition-transform duration-200 group-hover:scale-105 group-hover:border-portfolio-accent/60">
        <PillarSvg icon={pillar.icon} />
      </div>
      <HeadingTag className="mt-4 text-base font-semibold text-portfolio-text">{pillar.title}</HeadingTag>
      <p className="mt-2 text-sm leading-relaxed text-portfolio-muted">{pillar.description}</p>
    </article>
  );
}
