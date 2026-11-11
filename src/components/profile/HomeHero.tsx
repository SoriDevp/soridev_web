import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { aboutCtas, aboutHeadline, aboutName } from "@/lib/about";
import { getFeaturedProjects, projects } from "@/lib/projects";
import { projectRoute, projectsRoute } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

/** Cabecera principal de portada centrada en el perfil con tarjeta del proyecto destacado. */
export function HomeHero() {
  const featuredProject = getFeaturedProjects()[0];
  const previewSpecs = featuredProject?.limits?.slice(0, 4) ?? [];
  const headlineAccent = "Energía y Sistemas Conectados";
  const hasAccentPhrase = aboutHeadline.includes(headlineAccent);
  const headlinePrefix = hasAccentPhrase
    ? aboutHeadline.slice(0, aboutHeadline.indexOf(headlineAccent))
    : aboutHeadline;

  return (
    <section className="w-full border-b border-portfolio-line/60">
      <PageContainer className="py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="min-w-0 lg:col-span-7 xl:col-span-8">
            <div className="hero-stagger-1 inline-flex max-w-full items-center gap-2 rounded-full border border-portfolio-line bg-portfolio-panel/75 px-3.5 py-1.5 text-xs font-medium text-portfolio-muted">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-portfolio-green opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-portfolio-green" />
              </span>
              <span className="truncate">{aboutName} · {siteConfig.brand}</span>
            </div>

            <h1 className="hero-stagger-2 mt-5 text-[clamp(2rem,1.35rem+2.2vw,3.35rem)] font-semibold leading-[1.1] tracking-tight text-portfolio-text">
              {hasAccentPhrase ? (
                <>
                  {headlinePrefix}
                  <span className="bg-gradient-to-r from-portfolio-yellow via-portfolio-accent to-portfolio-green bg-clip-text text-transparent">
                    {headlineAccent}
                  </span>
                </>
              ) : (
                aboutHeadline
              )}
            </h1>

            <p className="hero-stagger-2 mt-5 max-w-[65ch] text-base leading-relaxed text-portfolio-muted sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="hero-stagger-3 mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={projectsRoute}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-portfolio-accent/55 bg-portfolio-accent/15 px-5 py-2.5 text-sm font-medium text-portfolio-text transition-all hover:-translate-y-0.5 hover:border-portfolio-accent hover:bg-portfolio-accent/25 hover:shadow-lg hover:shadow-portfolio-accent/15"
              >
                <span>Explorar proyectos ({projects.length})</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={aboutCtas.cv.href}
                download={aboutCtas.cv.fileName}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-portfolio-line bg-portfolio-panel/70 px-5 py-2.5 text-sm font-medium text-portfolio-text transition-all hover:-translate-y-0.5 hover:border-portfolio-accent hover:text-portfolio-accent"
              >
                <span>{aboutCtas.cv.label}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={siteConfig.links.email}
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-portfolio-muted transition-colors hover:text-portfolio-text"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>

          {featuredProject ? (
            <aside className="hero-stagger-4 min-w-0 lg:col-span-5 xl:col-span-4">
              <Link
                href={projectRoute(featuredProject.id)}
                className="portfolio-card-interactive group block rounded-2xl border border-portfolio-line bg-portfolio-panel/80 p-6 shadow-xl shadow-black/25 backdrop-blur-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="shrink-0 rounded-xl border border-portfolio-line bg-portfolio-bg/80 p-1.5">
                      <Image
                        src={featuredProject.logo}
                        alt={`Logo ${featuredProject.title}`}
                        width={44}
                        height={44}
                        className="rounded-lg"
                        priority
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-portfolio-accent">
                        Proyecto destacado
                      </p>
                      <p className="mt-0.5 truncate text-lg font-semibold text-portfolio-text">
                        {featuredProject.title}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={featuredProject.status} />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-portfolio-muted">
                  {featuredProject.subtitle}
                </p>

                {previewSpecs.length > 0 ? (
                  <dl className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {previewSpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="min-w-0 rounded-xl border border-portfolio-line/80 bg-portfolio-panel-soft/80 px-3 py-2.5"
                      >
                        <dt className="truncate text-[11px] text-portfolio-muted">{spec.label}</dt>
                        <dd className="mt-0.5 truncate font-mono text-sm font-semibold text-portfolio-text">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                <div className="mt-5 flex items-center justify-between border-t border-portfolio-line/80 pt-4 text-xs text-portfolio-muted">
                  <span>
                    {featuredProject.components.length > 0
                      ? `${featuredProject.components.length} subcomponentes · ${featuredProject.year}`
                      : `${featuredProject.category ?? "Proyecto"} · ${featuredProject.year}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-portfolio-accent transition-colors group-hover:text-portfolio-text">
                    Ver ficha
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </aside>
          ) : null}
        </div>
      </PageContainer>
    </section>
  );
}
