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
        className={`site-nav-item inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium sm:px-4 sm:text-sm ${
          isActive
            ? "border-transparent font-semibold text-portfolio-text"
            : "border-portfolio-accent/35 bg-portfolio-accent/10 text-portfolio-text hover:border-transparent"
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center opacity-90">
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="14" height="10" rx="2" />
              <path d="M3.5 6l6.5 4.5L16.5 6" />
            </svg>
          </span>
          <span>Contacto</span>
        </span>
        {isActive ? (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-yellow shadow-[0_0_8px_rgba(250,204,21,0.9)]"
          />
        ) : null}
      </Link>
    </li>
  );
}
