"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeRoute, normalizeRoutePath, projectsRoute } from "@/lib/routes";

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly icon: "home" | "projects";
  readonly matchPrefix?: boolean;
}

interface NavLinksProps {
  readonly onNavigate?: () => void;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: homeRoute, label: "Inicio", icon: "home" },
  { href: projectsRoute, label: "Proyectos", icon: "projects", matchPrefix: true },
];

function NavItemIcon({ kind }: { readonly kind: NavItem["icon"] }) {
  switch (kind) {
    case "home":
      return (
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
          <path d="M3.5 9.5L10 4l6.5 5.5" />
          <path d="M5.5 8.5v7.5h9V8.5" />
        </svg>
      );
    case "projects":
      return (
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
          <path d="M10 3.5L3.5 7l6.5 3.5L16.5 7 10 3.5z" />
          <path d="M3.5 10.5L10 14l6.5-3.5" />
          <path d="M3.5 14L10 17.5 16.5 14" />
        </svg>
      );
  }
}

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
              className={`site-nav-item inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium sm:text-sm ${
                isActive
                  ? "font-semibold text-portfolio-text"
                  : "text-portfolio-muted"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center opacity-90">
                  <NavItemIcon kind={item.icon} />
                </span>
                <span>{item.label}</span>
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
      })}
    </>
  );
}
