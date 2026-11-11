"use client";

import { useState } from "react";
import type { ProjectArchitectureNode } from "@/lib/projects";

interface ProjectArchitectureFlowProps {
  readonly nodes: readonly ProjectArchitectureNode[];
  readonly projectTitle: string;
}

/**
 * Diagrama interactivo de arquitectura de extremo a extremo.
 * Permite inspeccionar el rol y protocolo de cada eslabón y saltar a su ficha técnica.
 */
export function ProjectArchitectureFlow({ nodes, projectTitle }: ProjectArchitectureFlowProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");

  if (nodes.length === 0) {
    return null;
  }

  const activeNode = nodes.find((node) => node.id === selectedId) ?? nodes[0];
  const activeIndex = nodes.findIndex((node) => node.id === activeNode?.id);

  return (
    <div
      aria-label={`Flujo de arquitectura de ${projectTitle}`}
      className="mt-8 rounded-xl border border-portfolio-line/80 bg-portfolio-panel-soft/60 p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-portfolio-accent">
            Flujo de arquitectura interactivo
          </h3>
          <p className="mt-1 text-xs text-portfolio-muted sm:text-sm">
            Selecciona una etapa del sistema para inspeccionar su contrato de comunicación y saltar al módulo.
          </p>
        </div>
        <span className="font-mono text-xs text-portfolio-muted">
          Etapa {String(activeIndex + 1).padStart(2, "0")} / {String(nodes.length).padStart(2, "0")}
        </span>
      </div>

      <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:flex xl:items-stretch xl:gap-2">
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode?.id;
          const isLast = index === nodes.length - 1;

          return (
            <li key={node.id} className="flex min-w-0 flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`group flex h-full w-full min-w-0 flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-portfolio-accent bg-portfolio-accent/15 shadow-md shadow-black/25"
                    : "border-portfolio-line/80 bg-portfolio-panel/70 hover:border-portfolio-accent/50 hover:bg-portfolio-panel"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-portfolio-accent">
                    {String(index + 1).padStart(2, "0")} · {node.layer}
                  </span>
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                      isSelected ? "bg-portfolio-green" : "bg-portfolio-line group-hover:bg-portfolio-accent/60"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 truncate text-sm font-semibold text-portfolio-text">
                  {node.title}
                </p>
                {node.protocolToNext ? (
                  <p className="mt-1.5 truncate font-mono text-[11px] text-portfolio-muted">
                    → {node.protocolToNext}
                  </p>
                ) : (
                  <p className="mt-1.5 truncate font-mono text-[11px] text-portfolio-green">
                    ✓ Destino final
                  </p>
                )}
              </button>

              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="hidden shrink-0 font-mono text-sm text-portfolio-accent/70 xl:inline-block"
                >
                  →
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>

      {activeNode ? (
        <div
          aria-live="polite"
          className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-portfolio-line/90 bg-portfolio-panel/85 p-4 sm:flex-row sm:items-center"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-portfolio-accent/40 bg-portfolio-accent/10 px-2 py-0.5 font-mono text-[11px] text-portfolio-accent">
                {activeNode.layer}
              </span>
              <h4 className="text-sm font-semibold text-portfolio-text sm:text-base">
                {activeNode.title}
              </h4>
              {activeNode.protocolToNext ? (
                <span className="font-mono text-xs text-portfolio-muted">
                  · Salida: <strong className="font-medium text-portfolio-text">{activeNode.protocolToNext}</strong>
                </span>
              ) : null}
            </div>
            <p className="mt-2 max-w-[75ch] text-xs leading-relaxed text-portfolio-muted sm:text-sm">
              {activeNode.summary}
            </p>
          </div>

          {activeNode.targetComponentId ? (
            <a
              href={`#${activeNode.targetComponentId}`}
              className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-portfolio-accent/50 bg-portfolio-accent/15 px-3.5 py-1.5 text-xs font-medium text-portfolio-text transition-colors hover:border-portfolio-accent hover:bg-portfolio-accent/25"
            >
              <span>Ir al subcomponente</span>
              <span aria-hidden="true">↓</span>
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
