import Image from "next/image";
import { getTechIconPath } from "@/lib/tech-icons";

interface TechTagProps {
  readonly tag: string;
}

/** Etiqueta tecnológica con icono opcional desde la biblioteca SoriDev. */
export function TechTag({ tag }: TechTagProps) {
  const iconPath = getTechIconPath(tag);

  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-portfolio-line/80 bg-portfolio-panel-soft/90 px-2.5 py-1 text-xs text-portfolio-text/85 transition-all duration-150 hover:-translate-y-0.5 hover:border-portfolio-accent/60 hover:bg-portfolio-panel hover:text-portfolio-text">
      {iconPath ? (
        <Image
          src={iconPath}
          alt=""
          width={14}
          height={14}
          className="h-3.5 w-3.5 shrink-0 object-contain"
          aria-hidden="true"
        />
      ) : null}
      <span className="break-words">{tag}</span>
    </span>
  );
}
