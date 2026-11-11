"use client";

import { useEffect, useState } from "react";

interface CopyEmailPillProps {
  readonly email: string;
}

/**
 * Botón compacto para copiar el correo al portapapeles con confirmación visual accesible.
 */
export function CopyEmailPill({ email }: CopyEmailPillProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
    return () => {
      window.clearTimeout(timer);
    };
  }, [copied]);

  async function handleCopy() {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copiar dirección ${email}`}
      className={`inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-all duration-150 active:scale-95 ${
        copied
          ? "border-portfolio-green/55 bg-portfolio-green/15 text-portfolio-green"
          : "border-portfolio-line bg-portfolio-panel text-portfolio-muted hover:border-portfolio-accent/60 hover:text-portfolio-text"
      }`}
    >
      <span aria-live="polite">{copied ? "Copiado ✓" : "Copiar"}</span>
    </button>
  );
}
