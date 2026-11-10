"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactRoute, normalizeRoutePath } from "@/lib/routes";

interface ContactHeaderLinkProps {
  readonly onNavigate?: () => void;
}

/** Botón de cabecera hacia `/contacto` con estado activo compatible con `trailingSlash: true`. */
export function ContactHeaderLink({ onNavigate }: ContactHeaderLinkProps) {
  const pathname = usePathname();
  const isActive = normalizeRoutePath(pathname) === normalizeRoutePath(contactRoute);

  return (
    <li>
      <Link
        href={contactRoute}
        aria-current={isActive ? "page" : undefined}
        onClick={onNavigate}
        className={`site-nav-item inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
          isActive
            ? "border-portfolio-accent bg-portfolio-accent/25 font-semibold text-portfolio-text ring-1 ring-portfolio-accent/40"
            : "border-portfolio-accent/45 bg-portfolio-accent/10 text-portfolio-text hover:border-portfolio-accent hover:bg-portfolio-accent/20"
        }`}
      >
        <span>Contacto</span>
        {isActive ? (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-accent"
          />
        ) : null}
      </Link>
    </li>
  );
}
