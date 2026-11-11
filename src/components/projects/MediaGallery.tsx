"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectMedia } from "@/lib/projects";

interface MediaGalleryProps {
  readonly screenshots?: readonly ProjectMedia[];
  readonly fallbackLogo?: string;
  readonly title: string;
}

/** Galería de capturas con visor ampliado nativo `<dialog>`; muestra placeholder si aún no hay imágenes. */
export function MediaGallery({ screenshots, fallbackLogo, title }: MediaGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [selectedShot, setSelectedShot] = useState<ProjectMedia | null>(null);

  const hasScreenshots = Boolean(screenshots && screenshots.length > 0);

  function openLightbox(shot: ProjectMedia) {
    setSelectedShot(shot);
    dialogRef.current?.showModal();
  }

  function closeLightbox() {
    dialogRef.current?.close();
    setSelectedShot(null);
  }

  if (hasScreenshots && screenshots) {
    return (
      <>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {screenshots.map((shot) => (
            <figure
              key={shot.src}
              className="group min-w-0 overflow-hidden rounded-xl border border-portfolio-line bg-portfolio-panel-soft transition-colors hover:border-portfolio-accent/60"
            >
              <button
                type="button"
                onClick={() => openLightbox(shot)}
                aria-label={`Ampliar captura: ${shot.alt}`}
                className="relative block w-full cursor-zoom-in overflow-hidden text-left"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={640}
                  height={360}
                  className="h-auto w-full object-cover transition-transform duration-200 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full border border-portfolio-line/90 bg-portfolio-bg/85 px-2.5 py-1 font-mono text-[11px] text-portfolio-text opacity-0 transition-opacity group-hover:opacity-100">
                  Ampliar ↗
                </span>
              </button>
              {shot.caption ? (
                <figcaption className="px-3 py-2 text-xs text-portfolio-muted">
                  {shot.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>

        <dialog
          ref={dialogRef}
          onClose={() => setSelectedShot(null)}
          onClick={(event) => {
            if (event.target === dialogRef.current) {
              closeLightbox();
            }
          }}
          aria-label={selectedShot ? selectedShot.alt : `Captura de ${title}`}
          className="m-auto max-h-[90dvh] w-[min(94dvw,64rem)] overflow-hidden rounded-2xl border border-portfolio-line bg-portfolio-panel p-0 text-portfolio-text shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-xs"
        >
          {selectedShot ? (
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-3 border-b border-portfolio-line/80 bg-portfolio-panel-soft px-4 py-3">
                <p className="truncate text-xs font-medium text-portfolio-text sm:text-sm">
                  {selectedShot.caption ?? selectedShot.alt}
                </p>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex min-h-8 items-center rounded-lg border border-portfolio-line bg-portfolio-panel px-2.5 py-1 font-mono text-xs text-portfolio-muted transition-colors hover:border-portfolio-accent hover:text-portfolio-text"
                >
                  Cerrar (Esc)
                </button>
              </div>
              <div className="max-h-[80dvh] overflow-auto bg-portfolio-bg p-3 sm:p-5">
                <Image
                  src={selectedShot.src}
                  alt={selectedShot.alt}
                  width={1280}
                  height={720}
                  className="mx-auto h-auto max-h-[74dvh] w-auto rounded-lg object-contain"
                />
              </div>
            </div>
          ) : null}
        </dialog>
      </>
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
