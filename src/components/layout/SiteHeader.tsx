"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ContactHeaderLink } from "@/components/layout/ContactHeaderLink";
import { NavLinks } from "@/components/layout/NavLinks";
import { PageContainer } from "@/components/layout/PageContainer";
import { ScrollEnergyBar } from "@/components/layout/ScrollEnergyBar";
import { siteConfig } from "@/lib/site";

interface ToggleEventLike extends Event {
  readonly newState?: string;
}

function hasNativePopoverSupport(): boolean {
  return (
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover")
  );
}

/** Cabecera fija con navegación adaptativa en un único `<nav>` (popover en móvil e inline si cabe). */
export function SiteHeader() {
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const isWideRef = useRef(false);
  const lastWidthRef = useRef(0);
  const fallbackOpenRef = useRef(false);

  const [isWide, setIsWide] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [fallbackOpen, setFallbackOpen] = useState(false);

  useEffect(() => {
    fallbackOpenRef.current = fallbackOpen;
  }, [fallbackOpen]);

  const closeMenu = useCallback(() => {
    if (isWideRef.current) return;

    const menu = menuRef.current;
    if (menu && hasNativePopoverSupport()) {
      if (menu.matches(":popover-open")) {
        menu.hidePopover();
      }
      return;
    }

    setFallbackOpen(false);
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let rafId = 0;

    const measure = () => {
      const headerWidth = header.getBoundingClientRect().width;
      if (!isWideRef.current && headerWidth <= lastWidthRef.current) {
        return;
      }
      lastWidthRef.current = headerWidth;

      const supportsPopover = hasNativePopoverSupport();
      const wasOpen = supportsPopover
        ? menu.matches(":popover-open")
        : fallbackOpenRef.current;

      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth;

      if (!fits) {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen && supportsPopover) {
          menu.showPopover();
        }
      } else {
        setFallbackOpen(false);
        setIsMenuOpen(false);
      }

      isWideRef.current = fits;
      setIsWide(fits);

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(menu);

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEventLike;
      setIsMenuOpen(toggleEvent.newState === "open");
    };

    menu.addEventListener("toggle", handleToggle);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      menu.removeEventListener("toggle", handleToggle);
    };
  }, []);

  useEffect(() => {
    if (!fallbackOpen || isWide) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFallbackOpen(false);
        setIsMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) {
        return;
      }
      setFallbackOpen(false);
      setIsMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [fallbackOpen, isWide]);

  const handleFallbackTriggerClick = () => {
    if (hasNativePopoverSupport()) return;
    setFallbackOpen((prev) => {
      const next = !prev;
      setIsMenuOpen(next);
      return next;
    });
  };

  const expanded = !isWide && isMenuOpen;

  return (
    <header
      ref={headerRef}
      className={`site-header sticky top-0 z-40 w-full border-b border-portfolio-line/70 bg-portfolio-bg/85 backdrop-blur-md ${
        isWide ? "is-wide" : ""
      }`.trim()}
    >
      <PageContainer>
        <div
          ref={innerRef}
          className="site-header-inner flex items-center justify-between gap-3 py-3.5 sm:py-5"
        >
          <BrandLogo />

          <nav aria-label="Principal" className="flex shrink-0 items-center">
            <button
              ref={triggerRef}
              type="button"
              popoverTarget={menuId}
              popoverTargetAction="toggle"
              aria-controls={menuId}
              aria-expanded={expanded}
              onClick={handleFallbackTriggerClick}
              className="site-nav-trigger inline-flex min-h-10 items-center gap-2 rounded-full border border-portfolio-line bg-portfolio-panel/80 px-3.5 py-2 text-xs font-medium text-portfolio-text transition-colors hover:border-portfolio-accent/60 hover:bg-portfolio-panel"
            >
              <svg
                viewBox="0 0 20 20"
                width={16}
                height={16}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              >
                {expanded ? (
                  <>
                    <path d="M5 5l10 10" />
                    <path d="M15 5L5 15" />
                  </>
                ) : (
                  <>
                    <path d="M3 5.5h14" />
                    <path d="M3 10h14" />
                    <path d="M3 14.5h14" />
                  </>
                )}
              </svg>
              <span>Menú</span>
            </button>

            <ul
              ref={menuRef}
              id={menuId}
              popover={isWide ? undefined : "auto"}
              className={`site-nav-menu ${fallbackOpen && !isWide ? "is-popover-open" : ""}`.trim()}
            >
              <NavLinks onNavigate={closeMenu} />

              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de GitHub de SoriDev"
                  onClick={closeMenu}
                  className="site-nav-item inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-portfolio-muted sm:text-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marca estático con tamaño fijo. */}
                      <img
                        src="/tech/github-mark-white.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 shrink-0 opacity-85"
                        aria-hidden="true"
                      />
                    </span>
                    <span>GitHub</span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de LinkedIn de Esteban Calo"
                  onClick={closeMenu}
                  className="site-nav-item inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-portfolio-muted sm:text-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marca estático con tamaño fijo. */}
                      <img
                        src="/tech/linkedin.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="h-3.5 w-3.5 shrink-0 opacity-85"
                        aria-hidden="true"
                      />
                    </span>
                    <span>LinkedIn</span>
                  </span>
                </a>
              </li>

              <ContactHeaderLink onNavigate={closeMenu} />
            </ul>
          </nav>
        </div>
      </PageContainer>
      <ScrollEnergyBar />
    </header>
  );
}
