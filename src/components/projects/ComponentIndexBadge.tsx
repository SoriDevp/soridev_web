interface ComponentIndexBadgeProps {
  index: number;
}

/** Indicador de orden del subcomponente dentro del proyecto. */
export function ComponentIndexBadge({ index }: ComponentIndexBadgeProps) {
  const label = String(index + 1).padStart(2, "0");

  return (
    <div
      aria-hidden
      className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-portfolio-accent/35 bg-gradient-to-b from-portfolio-accent/20 to-portfolio-accent/5 shadow-inner shadow-portfolio-accent/10"
    >
      <span className="font-mono text-[10px] font-medium uppercase leading-none tracking-[0.2em] text-portfolio-muted">
        Nº
      </span>
      <span className="mt-0.5 font-mono text-lg font-bold leading-none text-portfolio-accent">
        {label}
      </span>
    </div>
  );
}
