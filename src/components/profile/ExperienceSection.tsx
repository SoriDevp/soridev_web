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

        <ol className="relative space-y-6 pl-6 before:absolute before:top-3 before:bottom-3 before:left-[9px] before:w-px before:bg-gradient-to-b before:from-portfolio-green/65 before:via-portfolio-accent/45 before:to-portfolio-line/60 before:content-[''] sm:pl-8 sm:before:left-[11px]">
          {aboutExperience.map((item) => (
            <li
              key={`${item.role}-${item.company}`}
              className={`portfolio-card-interactive relative rounded-2xl border bg-portfolio-panel/70 p-5 sm:p-6 ${
                item.current
                  ? "border-portfolio-green/40 border-l-2 border-l-portfolio-green"
                  : "border-portfolio-line"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[20px] h-3 w-3 rounded-full border-2 border-portfolio-bg sm:-left-[26px] ${
                  item.current
                    ? "bg-portfolio-green shadow-[0_0_10px_rgba(61,214,140,0.85)]"
                    : "bg-portfolio-accent"
                }`}
              />

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start lg:gap-8">
                <div className="min-w-0 border-b border-portfolio-line/80 pb-4 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                      item.current
                        ? "border-portfolio-green/35 bg-portfolio-green/10 text-portfolio-green"
                        : "border-portfolio-line bg-portfolio-panel-soft text-portfolio-muted"
                    }`}
                  >
                    {item.current ? (
                      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-portfolio-green opacity-65" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-portfolio-green" />
                      </span>
                    ) : null}
                    <span>{item.period}</span>
                  </span>

                  <CardHeading className="mt-3 text-lg font-semibold text-portfolio-text">
                    {item.role}
                  </CardHeading>
                  <p className="mt-1 text-sm font-medium text-portfolio-accent">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="max-w-[72ch] text-sm leading-relaxed text-portfolio-muted sm:text-base">
                    {item.summary}
                  </p>

                  {item.highlights && item.highlights.length > 0 ? (
                    <ul className="mt-4 space-y-2 border-t border-portfolio-line/70 pt-4">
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
                </div>
              </div>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}

