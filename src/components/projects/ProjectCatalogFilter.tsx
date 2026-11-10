"use client";

import { useState } from "react";
import type { PortfolioProject, ProjectCategory } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface ProjectCatalogFilterProps {
  readonly projects: readonly PortfolioProject[];
  readonly categories: readonly ProjectCategory[];
}

/** Catálogo interactivo en cliente con filtros por categoría para escalar a N proyectos. */
export function ProjectCatalogFilter({ projects, categories }: ProjectCatalogFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "all">("all");

  const filtered =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const showFilterBar = projects.length > 1 || categories.length > 1;

  return (
    <div className="space-y-8">
      {showFilterBar ? (
        <div
          role="group"
          aria-label="Filtrar proyectos por categoría"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-portfolio-line/70 pb-5"
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                selectedCategory === "all"
                  ? "border-portfolio-accent bg-portfolio-accent/15 text-portfolio-text"
                  : "border-portfolio-line bg-portfolio-panel/60 text-portfolio-muted hover:border-portfolio-accent/50 hover:text-portfolio-text"
              }`}
            >
              Todos ({projects.length})
            </button>
            {categories.map((category) => {
              const count = projects.filter((project) => project.category === category).length;
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? "border-portfolio-accent bg-portfolio-accent/15 text-portfolio-text"
                      : "border-portfolio-line bg-portfolio-panel/60 text-portfolio-muted hover:border-portfolio-accent/50 hover:text-portfolio-text"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-portfolio-muted">
            Mostrando {filtered.length} de {projects.length}
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} variant="featured" headingLevel="h2" />
        ))}
      </div>
    </div>
  );
}
