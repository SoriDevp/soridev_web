import { CursorSpotlight } from "@/components/layout/CursorSpotlight";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

interface PageShellProps {
  readonly children: React.ReactNode;
  readonly backdrop?: React.ReactNode;
}

/** Envoltorio común con foco ambiental reactivo, enlace de salto accesible, cabecera y pie. */
export function PageShell({ children, backdrop }: PageShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      {backdrop !== undefined ? backdrop : <CursorSpotlight />}
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
