"use client";

import { useEffect, useState } from "react";

/**
 * Línea de progreso energética de 2px en el borde inferior de la cabecera fija.
 * Refleja el avance de lectura a lo largo de la página.
 */
export function ScrollEnergyBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[2px] w-full overflow-hidden bg-transparent"
    >
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-gradient-to-r from-portfolio-yellow via-portfolio-accent to-portfolio-green shadow-[0_0_12px_rgba(250,204,21,0.65)] transition-[width] duration-100 ease-out"
      />
    </div>
  );
}
