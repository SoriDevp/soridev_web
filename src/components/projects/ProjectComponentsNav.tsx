"use client";

import { useEffect, useState } from "react";
import type { ProjectComponent } from "@/lib/projects";
import { StatusBadge } from "@/components/projects/StatusBadge";

interface ProjectComponentsNavProps {
  readonly components: readonly ProjectComponent[];
}

/**
 * Índice lateral de subcomponentes con seguimiento automático (scroll-spy)
 * mediante IntersectionObserver.
 */
export function ProjectComponentsNav({ components }: ProjectComponentsNavProps) {
  const [activeId, setActiveId] = useState<string>(components[0]?.id ?? "");

  useEffect(() => {
    if (components.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = components
      .map((component) => document.getElementById(component.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: [0, 0.25],
      }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [components]);

  return (
    <nav
      aria-label="Índice de subcomponentes"
      className="rounded-2xl border border-portfolio-line bg-portfolio-panel/70 p-4"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-portfolio-muted">
        Arquitectura ({components.length})
      </p>
      <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-col xl:gap-1.5">
        {components.map((component, index) => {
          const isActive = component.id === activeId;

          return (
            <li key={component.id} className="min-w-0">
              <a
                href={`#${component.id}`}
                onClick={() => setActiveId(component.id)}
                aria-current={isActive ? "location" : undefined}
                className={`flex min-w-0 items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition-colors xl:py-2 ${
                  isActive
                    ? "border-portfolio-accent/65 bg-portfolio-accent/15 text-portfolio-text"
                    : "border-portfolio-line/60 bg-portfolio-panel-soft/50 text-portfolio-muted hover:border-portfolio-line hover:bg-portfolio-panel-soft hover:text-portfolio-text xl:border-transparent xl:bg-transparent"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`shrink-0 font-mono text-xs font-semibold ${
                      isActive ? "text-portfolio-green" : "text-portfolio-accent"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate font-medium text-portfolio-text">
                    {component.title}
                  </span>
                </span>
                <span className="shrink-0">
                  <StatusBadge status={component.status} />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
