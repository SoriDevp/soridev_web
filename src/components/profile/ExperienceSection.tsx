import { PageContainer } from "@/components/layout/PageContainer";
import { aboutExperience } from "@/lib/about";

interface ExperienceSectionProps {
  readonly headingLevel?: "h2" | "h3";
}

/** Sección de experiencia profesional y prácticas a ancho completo. */
export function ExperienceSection({ headingLevel = "h2" }: ExperienceSectionProps) {
  const HeadingTag = headingLevel;
  const CardHeading = headingLevel === "h2" ? "h3" : "h4";

  return (
    <section
      id="experiencia"
      aria-label="Experiencia profesional"
      className="w-full scroll-mt-24 border-b border-portfolio-line/60 py-12 sm:py-16"
    >
      <PageContainer>
        <div className="mb-8">
          <HeadingTag className="text-[clamp(1.6rem,1.2rem+1.3vw,2.25rem)] font-semibold tracking-tight text-portfolio-text">
            Experiencia profesional
          </HeadingTag>
          <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-portfolio-muted">
            Recorrido entre instalaciones energéticas, iniciativa tecnológica y desarrollo de software.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {aboutExperience.map((item) => (
            <li
              key={`${item.role}-${item.company}`}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-portfolio-line bg-portfolio-panel/70 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-portfolio-line/80 pb-4">
                <div className="min-w-0">
                  <CardHeading className="text-lg font-semibold text-portfolio-text">
                    {item.role}
                  </CardHeading>
                  <p className="mt-1 text-sm font-medium text-portfolio-accent">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </div>

                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                    item.current
                      ? "border-portfolio-green/35 bg-portfolio-green/10 text-portfolio-green"
                      : "border-portfolio-line bg-portfolio-panel-soft text-portfolio-muted"
                  }`}
                >
                  {item.current ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-portfolio-green" aria-hidden="true" />
                  ) : null}
                  <span>{item.period}</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-portfolio-muted">{item.summary}</p>

              {item.highlights && item.highlights.length > 0 ? (
                <ul className="mt-5 space-y-2 border-t border-portfolio-line/70 pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-xs leading-relaxed text-portfolio-text/90 before:mt-1.5 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-portfolio-accent before:content-[''] sm:text-sm"
                    >
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}

