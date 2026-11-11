import { PageContainer } from "@/components/layout/PageContainer";
import { aboutCourses, aboutEducation } from "@/lib/about";

interface EducationSectionProps {
  readonly headingLevel?: "h2" | "h3";
}

/** Sección de formación reglada y complementaria a ancho completo. */
export function EducationSection({ headingLevel = "h2" }: EducationSectionProps) {
  const HeadingTag = headingLevel;
  const SubHeading = headingLevel === "h2" ? "h3" : "h4";

  return (
    <section
      id="formacion"
      aria-label="Formación"
      className="w-full scroll-mt-24 py-12 sm:py-16"
    >
      <PageContainer>
        <div className="mb-8">
          <HeadingTag className="text-[clamp(1.6rem,1.2rem+1.3vw,2.25rem)] font-semibold tracking-tight text-portfolio-text">
            Formación
          </HeadingTag>
          <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-portfolio-muted">
            Trayectoria académica que une desarrollo de software, energías renovables y electrónica.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-2xl border border-portfolio-line bg-portfolio-panel/70 p-5 sm:p-8 lg:col-span-8">
            <div className="flex items-center justify-between gap-3 border-b border-portfolio-line/80 pb-4">
              <SubHeading className="text-base font-semibold uppercase tracking-wide text-portfolio-text sm:text-lg">
                Formación reglada
              </SubHeading>
              <span className="font-mono text-xs text-portfolio-muted">
                {aboutEducation.length} titulaciones
              </span>
            </div>

            <ol className="mt-6 space-y-4">
              {aboutEducation.map((item) => (
                <li
                  key={`${item.title}-${item.period}`}
                  className={`portfolio-card-interactive rounded-xl border bg-portfolio-panel-soft/60 p-4 sm:p-5 ${
                    item.inProgress ? "border-portfolio-green/40" : "border-portfolio-line/80"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-portfolio-text sm:text-lg">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-portfolio-accent">{item.institution}</p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                        item.inProgress
                          ? "border-portfolio-green/35 bg-portfolio-green/10 text-portfolio-green"
                          : "border-portfolio-line bg-portfolio-panel px-3 text-portfolio-muted"
                      }`}
                    >
                      {item.inProgress ? (
                        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-portfolio-green opacity-65" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-portfolio-green" />
                        </span>
                      ) : null}
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-xs font-medium uppercase tracking-wider text-portfolio-muted">
                    {item.area}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="flex min-w-0 flex-col justify-between rounded-2xl border border-portfolio-line bg-portfolio-panel/70 p-5 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-portfolio-line/80 pb-4">
                <SubHeading className="text-base font-semibold uppercase tracking-wide text-portfolio-text sm:text-lg">
                  Formación complementaria
                </SubHeading>
                <span className="font-mono text-xs text-portfolio-muted">
                  {aboutCourses.length} cursos
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {aboutCourses.map((course) => (
                  <li
                    key={`${course.title}-${course.period}`}
                    className="rounded-xl border border-portfolio-line/80 bg-portfolio-panel-soft/60 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-portfolio-text sm:text-base">
                        {course.title}
                      </p>
                      <span className="shrink-0 font-mono text-xs text-portfolio-muted">
                        {course.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-portfolio-accent sm:text-sm">
                      {course.institution}
                    </p>
                    <p className="mt-2 text-xs text-portfolio-muted">{course.area}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-portfolio-line/80 pt-5 text-xs leading-relaxed text-portfolio-muted">
              Formación continua orientada a unir desarrollo multiplataforma, web moderna y sistemas físicos.
            </div>
          </aside>
        </div>
      </PageContainer>
    </section>
  );
}

