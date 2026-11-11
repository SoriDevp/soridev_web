"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  readonly children: React.ReactNode;
}

/**
 * Contenedor que revela suavemente cada sección existente al entrar en pantalla.
 * Respeta automáticamente `prefers-reduced-motion`.
 */
export function ScrollReveal({ children }: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.06,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`portfolio-scroll-reveal ${isVisible ? "is-visible" : ""}`.trim()}
    >
      {children}
    </div>
  );
}
