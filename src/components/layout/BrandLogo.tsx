import Link from "next/link";
import { siteConfig } from "@/lib/site";

interface BrandLogoProps {
  /** Si es true, el logo enlaza a la home. */
  linked?: boolean;
}

/** Marca SoriDev: logotipo SVG y nombre visible solo desde `sm`. */
export function BrandLogo({ linked = true }: BrandLogoProps) {
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element -- SVG con proporción fija; altura explícita evita miniatura por mm en el archivo.
    <img
      src={siteConfig.logo}
      alt={`Logo ${siteConfig.brand}`}
      width={196}
      height={38}
      className="h-8 w-auto sm:h-10"
      decoding="async"
      fetchPriority="high"
    />
  );

  const content = (
    <div className="flex items-center gap-3 sm:gap-5">{logo}</div>
  );

  if (!linked) {
    return content;
  }

  return (
    <Link
      href="/"
      className="shrink-0 transition-opacity hover:opacity-90"
      aria-label={siteConfig.brand}
    >
      {content}
    </Link>
  );
}
