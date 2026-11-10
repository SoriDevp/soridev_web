import Image from "next/image";
import type { ProjectMedia } from "@/lib/projects";

interface MediaGalleryProps {
  screenshots?: ProjectMedia[];
  fallbackLogo?: string;
  title: string;
}

/** Galería de capturas; muestra placeholder si aún no hay imágenes. */
export function MediaGallery({ screenshots, fallbackLogo, title }: MediaGalleryProps) {
  const hasScreenshots = screenshots && screenshots.length > 0;

  if (hasScreenshots) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {screenshots.map((shot) => (
          <figure
            key={shot.src}
            className="min-w-0 overflow-hidden rounded-xl border border-portfolio-line bg-portfolio-panel-soft"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={640}
              height={360}
              className="h-auto w-full object-cover"
            />
            {shot.caption ? (
              <figcaption className="px-3 py-2 text-xs text-portfolio-muted">{shot.caption}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-portfolio-line bg-portfolio-panel-soft/60">
      {fallbackLogo ? (
        <div className="flex flex-col items-center gap-3 p-6 text-center">
          <Image
            src={fallbackLogo}
            alt={`Logo ${title}`}
            width={72}
            height={72}
            className="opacity-80"
          />
          <p className="text-sm text-portfolio-muted">Capturas próximamente</p>
        </div>
      ) : (
        <p className="text-sm text-portfolio-muted">Capturas próximamente</p>
      )}
    </div>
  );
}
