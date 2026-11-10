"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { aboutRoute, projectsRoute } from "@/lib/routes";

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly matchPrefix?: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
   { href: aboutRoute, label: "Sobre mí" , matchPrefix: true },
  { href: projectsRoute, label: "Proyectos" }
];

function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

/** Enlaces internos con estado activo compatible con `trailingSlash: true`. */
export function NavLinks() {
  const pathname = usePathname();
  const current = normalizePath(pathname);

  return (
    <>
      {NAV_ITEMS.map((item) => {
        const target = normalizePath(item.href);
        const isActive = item.matchPrefix
          ? current === target || current.startsWith(`${target}/`)
          : current === target;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
              isActive
                ? "bg-portfolio-accent/15 text-portfolio-accent ring-1 ring-portfolio-accent/35"
                : "text-portfolio-muted hover:bg-portfolio-panel/70 hover:text-portfolio-text"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

