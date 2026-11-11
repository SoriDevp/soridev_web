"use client";

import { useEffect, useRef } from "react";

/**
 * Halo radial sutil reactivo al puntero sobre el fondo oscuro del portafolio.
 * No captura eventos ni altera la legibilidad; se desactiva con `prefers-reduced-motion`.
 */
export function CursorSpotlight() {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || typeof window === "undefined") {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    let nextX = 50;
    let nextY = 20;

    const commitPosition = () => {
      rafId = 0;
      layer.style.setProperty("--spotlight-x", `${nextX}px`);
      layer.style.setProperty("--spotlight-y", `${nextY}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      nextX = event.clientX;
      nextY = event.clientY;
      layer.style.opacity = "1";
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitPosition);
      }
    };

    const handlePointerLeave = () => {
      layer.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(540px circle at var(--spotlight-x, 50%) var(--spotlight-y, 20%), rgba(107, 159, 255, 0.10), rgba(250, 204, 21, 0.045) 42%, transparent 72%)",
      }}
    />
  );
}
