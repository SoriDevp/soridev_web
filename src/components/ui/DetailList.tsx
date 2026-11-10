interface DetailListProps {
  readonly title: string;
  readonly items: readonly string[];
  readonly headingLevel?: "h3" | "h4";
}

/** Bloque de lista con título para requisitos, responsabilidades o highlights. */
export function DetailList({ title, items, headingLevel = "h3" }: DetailListProps) {
  if (items.length === 0) {
    return null;
  }

  const HeadingTag = headingLevel;

  return (
    <div className="min-w-0">
      <HeadingTag className="mb-3 text-sm font-semibold uppercase tracking-wide text-portfolio-text">
        {title}
      </HeadingTag>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex min-w-0 gap-2 text-sm leading-relaxed text-portfolio-muted before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-portfolio-accent before:content-['']"
          >
            <span className="min-w-0 break-words">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
