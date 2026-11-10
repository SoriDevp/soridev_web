import { BrandLogo } from "@/components/layout/BrandLogo";
import { NavLinks } from "@/components/layout/NavLinks";
import { PageContainer } from "@/components/layout/PageContainer";
import { siteConfig } from "@/lib/site";

/** Cabecera fija de ancho completo con marca SoriDev y navegación principal. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-portfolio-line/70 bg-portfolio-bg/85 backdrop-blur-md">
      <PageContainer className="flex items-center justify-between gap-3 py-4 sm:py-5">
        <BrandLogo />

        <nav aria-label="Principal" className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <NavLinks />

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de GitHub de SoriDev"
            className="inline-flex min-h-9 min-w-9 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium text-portfolio-muted transition-colors hover:bg-portfolio-panel/70 hover:text-portfolio-text sm:px-3 sm:text-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marca estático con tamaño fijo. */}
            <img
              src="/tech/github-mark-white.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0 opacity-85"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de LinkedIn de Esteban Calo"
            className="inline-flex min-h-9 min-w-9 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium text-portfolio-muted transition-colors hover:bg-portfolio-panel/70 hover:text-portfolio-text sm:px-3 sm:text-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marca estático con tamaño fijo. */}
            <img
              src="/tech/linkedin.svg"
              alt=""
              width={15}
              height={15}
              className="h-3.5 w-3.5 shrink-0 opacity-85"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>

          <a
            href={siteConfig.links.email}
            className="inline-flex min-h-9 items-center whitespace-nowrap rounded-full border border-portfolio-accent/45 bg-portfolio-accent/10 px-3.5 py-1.5 text-xs font-medium text-portfolio-text transition-colors hover:border-portfolio-accent hover:bg-portfolio-accent/20 sm:px-4 sm:text-sm"
            aria-label={`Enviar email a ${siteConfig.contactEmail}`}
          >
            Contacto
          </a>
        </nav>
      </PageContainer>
    </header>
  );
}
