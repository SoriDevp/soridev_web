import { PageContainer } from "@/components/layout/PageContainer";
import { PhilosophyCard } from "@/components/profile/PhilosophyCard";
import { SectionQuote } from "@/components/ui/SectionQuote";
import { TagList } from "@/components/ui/TagList";
import {
  aboutCtas,
  aboutHeadline,
  aboutName,
  aboutParagraphs,
  aboutPhilosophy,
  aboutPhilosophyQuote,
  aboutStackQuote,
  aboutTechStackGroups,
} from "@/lib/about";

interface AboutSectionProps {
  readonly headingLevel?: "h1" | "h2";
  readonly showHeadline?: boolean;
}

/** Sección «Sobre mí» distribuida a ancho completo con narrativa personal, stack y filosofía. */
export function AboutSection({ headingLevel = "h1", showHeadline = true }: AboutSectionProps) {
  const SubHeading = headingLevel === "h1" ? "h2" : "h3";
  const cardHeadingLevel = headingLevel === "h1" ? "h3" : "h4";

  return (
    <section
      id="sobre-mi"
      aria-label="Sobre mí"
      className="w-full scroll-mt-24 border-b border-portfolio-line/60 py-12 sm:py-16"
    >
      <PageContainer>
        <div className="mb-8">
          {headingLevel === "h1" ? (
            <h1 className="text-[clamp(1.75rem,1.25rem+1.6vw,2.6rem)] font-semibold tracking-tight text-portfolio-text">
              Sobre mí
            </h1>
          ) : (
            <h2 className="text-[clamp(1.6rem,1.2rem+1.3vw,2.25rem)] font-semibold tracking-tight text-portfolio-text">
              Sobre mí
            </h2>
          )}
          {showHeadline ? (
            <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-portfolio-muted">
              {aboutHeadline}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-2xl border border-portfolio-line bg-portfolio-panel/70 p-5 sm:p-8 lg:col-span-7">
            <p className="text-xl font-semibold text-portfolio-text sm:text-2xl">{aboutName}</p>

            <div className="mt-5 space-y-4">
              {aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-[68ch] text-sm leading-relaxed text-portfolio-muted sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={aboutCtas.cv.href}
                download={aboutCtas.cv.fileName}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-portfolio-line bg-portfolio-panel-soft px-5 py-2.5 text-sm font-medium text-portfolio-text transition-colors hover:border-portfolio-accent hover:text-portfolio-accent"
              >
                <span>{aboutCtas.cv.label}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={aboutCtas.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-portfolio-accent/45 bg-portfolio-accent/10 px-5 py-2.5 text-sm font-medium text-portfolio-accent transition-colors hover:border-portfolio-accent hover:bg-portfolio-accent/20 hover:text-portfolio-text"
              >
                <span>{aboutCtas.github.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={aboutCtas.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-portfolio-line bg-portfolio-panel-soft px-5 py-2.5 text-sm font-medium text-portfolio-text transition-colors hover:border-portfolio-accent hover:text-portfolio-accent"
              >
                <span>{aboutCtas.linkedin.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <aside className="flex min-w-0 flex-col justify-between rounded-2xl border border-portfolio-line bg-portfolio-panel/70 p-5 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-portfolio-accent">
                Capacidades técnicas
              </p>
              <SubHeading className="mt-2 text-lg font-semibold text-portfolio-text">
                Stack y herramientas principales
              </SubHeading>
              <SectionQuote quote={aboutStackQuote} />

              <div className="mt-6 space-y-5">
                {aboutTechStackGroups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-portfolio-muted">
                      {group.label}
                    </p>
                    <TagList tags={[...group.tags]} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-portfolio-line/80 pt-5 text-xs leading-relaxed text-portfolio-muted">
              Enfoque integral de producto: desde el diseño de interfaces y APIs hasta bases de datos, despliegue e integración con entornos técnicos.
            </div>
          </aside>
        </div>

        <div className="mt-10">
          <SubHeading className="text-lg font-semibold text-portfolio-text sm:text-xl">
            Mi filosofía de trabajo
          </SubHeading>
          <SectionQuote quote={aboutPhilosophyQuote} />
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {aboutPhilosophy.map((pillar) => (
              <PhilosophyCard
                key={pillar.title}
                pillar={pillar}
                headingLevel={cardHeadingLevel}
              />
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
