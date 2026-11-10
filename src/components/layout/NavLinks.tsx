"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { aboutRoute, normalizeRoutePath, projectsRoute } from "@/lib/routes";

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly matchPrefix?: boolean;
}

interface NavLinksProps {
  readonly onNavigate?: () => void;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: aboutRoute, label: "Sobre mí", matchPrefix: true },
  { href: projectsRoute, label: "Proyectos" },
];

/** Enlaces internos de cabecera con estado activo compatible con `trailingSlash: true`. */
export function NavLinks({ onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const current = normalizeRoutePath(pathname);

  return (
    <>
      {NAV_ITEMS.map((item) => {
        const target = normalizeRoutePath(item.href);
        const isActive = item.matchPrefix
          ? current === target || current.startsWith(`${target}/`)
          : current === target;

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className={`site-nav-item inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                isActive
                  ? "bg-portfolio-accent/15 font-semibold text-portfolio-accent ring-1 ring-portfolio-accent/40"
                  : "text-portfolio-muted hover:bg-portfolio-panel/70 hover:text-portfolio-text"
              }`}
            >
              <span>{item.label}</span>
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-accent"
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </>
  );
}
