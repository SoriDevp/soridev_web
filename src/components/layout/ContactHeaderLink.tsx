"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactRoute, normalizeRoutePath } from "@/lib/routes";

/** Botón de cabecera hacia `/contacto` con estado activo compatible con `trailingSlash: true`. */
export function ContactHeaderLink() {
  const pathname = usePathname();
  const isActive = normalizeRoutePath(pathname) === normalizeRoutePath(contactRoute);

  return (
    <Link
      href={contactRoute}
      aria-current={isActive ? "page" : undefined}
      className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
        isActive
          ? "border-portfolio-accent bg-portfolio-accent/25 text-portfolio-text ring-1 ring-portfolio-accent/35"
          : "border-portfolio-accent/45 bg-portfolio-accent/10 text-portfolio-text hover:border-portfolio-accent hover:bg-portfolio-accent/20"
      }`}
    >
      Contacto
    </Link>
  );
}
