interface SectionQuoteProps {
  readonly quote: string;
}

/** Cita breve de apertura para secciones del perfil personal. */
export function SectionQuote({ quote }: SectionQuoteProps) {
  return (
    <blockquote className="mt-3 max-w-[68ch] border-l-2 border-portfolio-accent/70 pl-4 text-sm leading-relaxed text-portfolio-text/90 sm:text-base">
      «{quote}»
    </blockquote>
  );
}
