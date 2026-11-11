import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailPill } from "@/components/contact/CopyEmailPill";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageShell } from "@/components/layout/PageShell";
import { siteConfig } from "@/lib/site";

/** Página de contacto estática (recargable en hosting Apache/Hostinger). */
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Contacto | ${siteConfig.brand}`,
  description:
    "Contacta con Esteban Calo (SoriDev) para conocer mi perfil profesional, entrevistas y oportunidades en desarrollo de software, energía y sistemas conectados.",
};

/** Página `/contacto` con formulario directo y canales alternativos. */
export default function ContactPage() {
  return (
    <PageShell>
      <section aria-label="Contacto directo" className="w-full py-12 sm:py-16">
        <PageContainer>
            <div className="hero-stagger-1 mb-8 max-w-[68ch]">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-portfolio-accent">
                Contacto profesional
              </p>
              <h1 className="mt-2 text-[clamp(1.75rem,1.25rem+1.6vw,2.6rem)] font-semibold tracking-tight text-portfolio-text">
                Conecta conmigo
              </h1>
              <p className="mt-3 text-base leading-relaxed text-portfolio-muted">
                Si quieres conocer mejor mi perfil, concertar una entrevista o valorar mi incorporación a tu equipo, escríbeme directamente a{" "}
                <span className="font-mono text-sm text-portfolio-text">{siteConfig.contactEmail}</span>{" "}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="hero-stagger-2 min-w-0 lg:col-span-7">
                <ContactForm />
              </div>

              <aside className="min-w-0 space-y-6 lg:col-span-5">
                <div className="hero-stagger-3 portfolio-card-interactive rounded-2xl border border-portfolio-line bg-portfolio-panel/75 p-6 backdrop-blur-sm sm:p-7">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-portfolio-accent">
                    Canales directos
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-portfolio-text">
                    Otras vías de contacto
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-portfolio-muted">
                    Si prefieres escribir desde tu gestor de correo o revisar mi trayectoria y código antes de contactar:
                  </p>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="rounded-xl border border-portfolio-line/80 bg-portfolio-panel-soft/80 px-4 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-portfolio-accent/55">
                      <dt className="text-xs text-portfolio-muted">Correo electrónico</dt>
                      <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={siteConfig.links.email}
                          className="font-mono text-sm font-medium text-portfolio-accent transition-colors hover:text-portfolio-text"
                        >
                          {siteConfig.contactEmail}
                        </a>
                        <CopyEmailPill email={siteConfig.contactEmail} />
                      </dd>
                    </div>

                    <div className="rounded-xl border border-portfolio-line/80 bg-portfolio-panel-soft/80 px-4 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-portfolio-accent/55">
                      <dt className="text-xs text-portfolio-muted">Código y repositorios</dt>
                      <dd className="mt-1">
                        <a
                          href={siteConfig.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 font-medium text-portfolio-text transition-colors hover:text-portfolio-accent"
                        >
                          <span>GitHub · SoriDevp</span>
                          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            ↗
                          </span>
                        </a>
                      </dd>
                    </div>

                    <div className="rounded-xl border border-portfolio-line/80 bg-portfolio-panel-soft/80 px-4 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-portfolio-accent/55">
                      <dt className="text-xs text-portfolio-muted">Perfil profesional</dt>
                      <dd className="mt-1">
                        <a
                          href={siteConfig.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 font-medium text-portfolio-text transition-colors hover:text-portfolio-accent"
                        >
                          <span>LinkedIn · Esteban Calo</span>
                          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            ↗
                          </span>
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="hero-stagger-4 portfolio-card-interactive relative overflow-hidden rounded-2xl border border-portfolio-green/40 bg-gradient-to-br from-portfolio-green/10 via-portfolio-panel/85 to-portfolio-accent/10 p-6 shadow-lg shadow-black/20 backdrop-blur-sm sm:p-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-portfolio-green/40 bg-portfolio-green/15 px-3 py-1 text-xs font-medium text-portfolio-green">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-portfolio-green opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-portfolio-green" />
                    </span>
                    <span>Disponible para entrevistas e incorporación</span>
                  </div>

                  <h2 className="mt-4 text-lg font-semibold tracking-tight text-portfolio-text">
                    Interés profesional y privacidad
                  </h2>

                  <p className="mt-2 text-sm font-medium leading-relaxed text-portfolio-text">
                    Busco aportar valor real en un equipo técnico donde conectar desarrollo de software y sistemas físicos.
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-portfolio-muted">
                    Abierto a entrevistas y oportunidades en desarrollo backend, frontend o fullstack, telemetría energética e integración de dispositivos conectados.
                  </p>
                </div>
              </aside>
            </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}

