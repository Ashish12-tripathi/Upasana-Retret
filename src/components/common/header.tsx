"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { headerContent, type HeaderContent } from "@/lib/header";
import { getLenis } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils/cn";

type HeaderProps = {
  /**
   * `false`: solid ivory header that sticks to the top of the page.
   * `true`: floats transparent over a full-bleed hero image and turns solid on scroll.
   * Defaults to `true` on the paths listed in `content.overlayPaths`.
   */
  overlay?: boolean;
  content?: HeaderContent;
};

/** Desktop navigation appears at Tailwind's `xl` breakpoint (1280px). */
const DESKTOP_QUERY = "(min-width: 80rem)";
/** Scroll distance (px) after which the header turns solid. */
const SCROLL_THRESHOLD = 60;
/** Mobile menu reveal animation. */
const PANEL_MS = 700;
const PANEL_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

// Scroll position read through useSyncExternalStore: no setState in effects,
// and the server render (false) matches the first client render.
function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getIsScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getIsScrolledOnServer = () => false;

export function Header({ overlay: overlayProp, content = headerContent }: HeaderProps) {
  const { logo, homeHref, navLinks, cta, overlayPaths } = content;

  const pathname = usePathname();
  const overlay = overlayProp ?? overlayPaths.includes(pathname);
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribeToScroll, getIsScrolled, getIsScrolledOnServer);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const solid = !overlay || scrolled || open;
  const isActive = (href: string) => href !== "#" && href === pathname;

  const closeMenu = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // While the menu is open: lock page scroll, move focus into the menu, keep Tab
  // inside header toggle + menu, close on Escape and when resizing to desktop.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const lenis = getLenis();
    lenis?.stop();

    const focusables = () => [
      toggleRef.current,
      ...(panelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []),
    ].filter((el): el is HTMLElement => el !== null);

    const frame = requestAnimationFrame(() => focusables()[1]?.focus({ preventScroll: true }));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !items.includes(active)) {
        event.preventDefault();
        first?.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      cancelAnimationFrame(frame);
      root.style.overflow = previousOverflow;
      lenis?.start();
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, closeMenu]);

  return (
    <>
      <header
        // Every visual change (colour, blur, shadow, height) eases over 700ms.
        // On overlay pages the header slides in. When the homepage loader is on the page,
        // globals.css delays it until the curtain lifts (CSS, not pathname: the root layout
        // is prerendered once, so a pathname check here would not match on the server).
        data-intro-header=""
        className={cn(
          "inset-x-0 top-0 z-50 border-b transition-all duration-700 ease-out-expo",
          overlay ? "fixed animate-header-in" : "sticky",
          solid
            ? "border-forest/10 bg-ivory/90 backdrop-blur-md"
            : "border-transparent bg-transparent backdrop-blur-[0px]",
          scrolled && !open ? "shadow-soft" : "shadow-none",
          scrolled ? "py-2 md:py-3" : overlay ? "py-4 md:py-6" : "py-3 md:py-4",
          // Phones in landscape: every pixel of height counts.
          "phone-landscape:py-2",
        )}
      >
        <ResponsivePageContainer>
          <div className="flex items-center justify-between gap-6">
            <Link
              href={homeHref}
              onClick={() => closeMenu(false)}
              className="relative shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                loading="eager"
                className="h-12 w-auto md:h-14 xl:h-16 phone-landscape:h-10"
              />
            </Link>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-8 2xl:gap-10">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group/nav eyebrow relative text-2xs transition-colors duration-500",
                          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                          solid
                            ? active
                              ? "text-forest"
                              : "text-charcoal hover:text-forest"
                            : "text-ivory/85 hover:text-ivory",
                        )}
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-500 group-hover/nav:w-full",
                            active ? "w-full" : "w-0",
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <Button
                href={cta.href}
                aria-current={isActive(cta.href) ? "page" : undefined}
                variant={solid ? "forest" : "gold"}
                // Hidden while the menu is open: the menu has its own (larger) Contact button.
                className={cn("hidden phone-landscape:h-10", open ? "sm:hidden" : "sm:inline-flex")}
              >
                {cta.label}
              </Button>
              <Button
                ref={toggleRef}
                variant={solid ? "outline-dark" : "outline-light"}
                size="icon"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls={menuId}
                onClick={() => setOpen((value) => !value)}
                className="xl:hidden phone-landscape:size-10"
              >
                {open ? <CloseIcon /> : <MenuIcon />}
              </Button>
            </div>
          </div>
        </ResponsivePageContainer>
      </header>

      {/* Mobile / tablet menu. A sibling of <header> because the header's backdrop-blur
          would otherwise become the containing block for this fixed panel. */}
      <div
        id={menuId}
        ref={panelRef}
        inert={!open}
        // Lets the menu scroll natively while page smooth-scroll is paused.
        data-lenis-prevent=""
        style={{
          // Visible immediately on open (so focus can move in); hidden only after the
          // closing clip animation has finished.
          transition: `clip-path ${PANEL_MS}ms ${PANEL_EASE}, visibility 0s linear ${open ? 0 : PANEL_MS}ms`,
        }}
        className={cn(
          "fixed inset-0 z-40 overflow-y-auto bg-forest-deep text-ivory xl:hidden",
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <ResponsivePageContainer>
          {/* Top padding clears the header (80px phones / up to 104px tablets); bottom
              padding respects the iPhone home indicator. */}
          <div className="flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-22 md:pb-10 md:pt-28 phone-landscape:pb-4 phone-landscape:pt-18">
            <nav aria-label="Mobile">
              {/* Phones in landscape: two columns, so every link fits without scrolling. */}
              <ul className="border-t border-ivory/10 phone-landscape:grid phone-landscape:grid-flow-col phone-landscape:grid-rows-3 phone-landscape:gap-x-10 phone-landscape:border-t-0">
                {navLinks.map((link, index) => {
                  const active = isActive(link.href);
                  return (
                    <li
                      key={link.label}
                      style={{ transitionDelay: open ? `${250 + index * 60}ms` : "0ms" }}
                      className={cn(
                        "border-b border-ivory/10 transition-[opacity,translate] duration-700 ease-out-expo",
                        open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                      )}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => closeMenu(false)}
                        className={cn(
                          "group/link flex items-center gap-4 py-2.5 transition-colors duration-500 md:gap-6 md:py-3.5 phone-landscape:py-2 [@media(max-height:36rem)]:py-2.5",
                          "hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                          "aria-[current=page]:text-gold",
                        )}
                      >
                        {/* Fluid: follows width AND height, so all links fit short phones
                            (21px at 375x667, 24px at 430x932) and stay calm on tablets. */}
                        <span className="min-w-0 flex-1 truncate font-display text-[clamp(1.25rem,min(5.6vw,3.6svh),2.25rem)] leading-tight phone-landscape:text-xl">
                          {link.label}
                        </span>
                        <ArrowIcon
                          className={cn(
                            "size-4 shrink-0 transition-all duration-500 ease-out-expo md:size-5",
                            active
                              ? "text-gold"
                              : "-translate-x-1 text-ivory/30 group-hover/link:translate-x-0 group-hover/link:text-gold",
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Pushed to the bottom of the screen; scrolls with the links on very short screens. */}
            <div
              style={{ transitionDelay: open ? `${250 + navLinks.length * 60}ms` : "0ms" }}
              className={cn(
                "mt-auto pt-10 transition-[opacity,translate] duration-700 ease-out-expo md:pt-14 phone-landscape:pt-5",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
            >
              <Button
                href={cta.href}
                aria-current={isActive(cta.href) ? "page" : undefined}
                variant="gold"
                size="lg"
                fullWidth
                onClick={() => closeMenu(false)}
                className="phone-landscape:h-11"
              >
                {cta.label}
              </Button>

            </div>
          </div>
        </ResponsivePageContainer>
      </div>
    </>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M4 12h15m-5-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
