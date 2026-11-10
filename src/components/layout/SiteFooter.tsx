import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { aboutCtas } from "@/lib/about";
import { aboutRoute, contactRoute, homeRoute, projectsRoute } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

/** Pie de página de ancho completo con enlaces de navegación y contacto. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-portfolio-line/80 bg-portfolio-panel-soft/50">
      <PageContainer className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-portfolio-text">
            © {year} {siteConfig.brand} — {siteConfig.domain}
          </p>
          <p className="mt-1 text-xs text-portfolio-muted">
            Portfolio técnico de software, energía y sistemas conectados.
          </p>
        </div>

        <nav
          aria-label="Pie de página"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-portfolio-muted"
        >
          <Link href={homeRoute} className="transition-colors hover:text-portfolio-text">
            Inicio
          </Link>
          <Link href={projectsRoute} className="transition-colors hover:text-portfolio-text">
            Proyectos
          </Link>
          <Link href={aboutRoute} className="transition-colors hover:text-portfolio-text">
            Sobre mí
          </Link>
          <Link href={contactRoute} className="transition-colors hover:text-portfolio-text">
            Contacto
          </Link>
          <a
            href={aboutCtas.cv.href}
            download={aboutCtas.cv.fileName}
            className="transition-colors hover:text-portfolio-text"
          >
            CV (PDF)
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-portfolio-text"
          >
            GitHub
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-portfolio-text"
          >
            LinkedIn
          </a>
          <a href={siteConfig.links.email} className="text-portfolio-accent hover:text-portfolio-text">
            {siteConfig.contactEmail}
          </a>
        </nav>
      </PageContainer>
    </footer>
  );
}
