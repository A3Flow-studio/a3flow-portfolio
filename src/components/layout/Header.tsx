import { ArrowRight, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import {
  type A3Theme,
  BRAND,
  CONTACT_CONTENT,
  NAV_CTA,
  NAV_ITEMS,
} from "../../data/a3flowContent";
import { getBreadcrumbs, type ResolvedRoute } from "../../lib/routes";
import { A3FlowMark } from "../brand/A3FlowMark";
import { MagneticButton, STUDIO_EASE } from "../ui/MotionPrimitives";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface HeaderProps {
  theme: A3Theme;
  ready?: boolean;
  hidden?: boolean;
  currentRoute: ResolvedRoute;
  onNavigate: (path: string, hash?: string) => void;
  onToggleTheme: () => void;
}

const OVERLAY_LINKS = [
  { label: "Home", href: "/", index: "01" },
  { label: "Works", href: "/works", index: "02" },
  { label: "Services", href: "/services", index: "03" },
  { label: "About", href: "/about", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
] as const;

export function Header({
  theme,
  ready = true,
  hidden = false,
  currentRoute,
  onNavigate,
  onToggleTheme,
}: HeaderProps) {
  const { handleAnchor, scrollToHash, stop, start } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const lastScrollYRef = useRef(0);
  const scrollIdleTimerRef = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isHome = currentRoute.kind === "home";
  const breadcrumbs = getBreadcrumbs(currentRoute);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    setScrolled(window.scrollY > 36);

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);

      if (currentY <= 36) {
        if (scrollIdleTimerRef.current !== null) {
          window.clearTimeout(scrollIdleTimerRef.current);
          scrollIdleTimerRef.current = null;
        }
        setIsScrolling(false);
        lastScrollYRef.current = currentY;
        return;
      }

      if (Math.abs(currentY - lastScrollYRef.current) >= 4) {
        setIsScrolling(true);
        if (scrollIdleTimerRef.current !== null) {
          window.clearTimeout(scrollIdleTimerRef.current);
        }
        scrollIdleTimerRef.current = window.setTimeout(() => {
          setIsScrolling(false);
          scrollIdleTimerRef.current = null;
        }, 420);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
        scrollIdleTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const menuTrigger = menuButtonRef.current;

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      start();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      menuTrigger?.focus();
    };
  }, [menuOpen, stop, start]);

  const nextThemeLabel =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";
  const isVisible =
    ready && (!hidden || menuOpen) && (!isScrolling || isInteracting || menuOpen);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    if (href.startsWith("/")) {
      event.preventDefault();
      if (currentRoute.path === href && !href.includes("#")) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        onNavigate(href);
      }
      return;
    }
    handleAnchor(event);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: "-100%" }}
        transition={{
          duration: 0.36,
          delay: !isVisible || scrolled ? 0 : 0.08,
          ease: STUDIO_EASE,
        }}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onFocusCapture={() => setIsInteracting(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsInteracting(false);
          }
        }}
        aria-hidden={!isVisible || undefined}
        inert={!isVisible}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
          !isVisible ? "pointer-events-none" : ""
        } ${
          scrolled || !isHome
            ? "border-b border-[var(--a3-line)] bg-[var(--a3-bg)]/88 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="relative flex items-center justify-between gap-4 px-[5vw] py-4 sm:py-5">
          {/* Left Wordmark (+ Architectural Breadcrumb on Subpages) */}
          <div className="flex min-w-0 items-center gap-4">
            <a
              href="/"
              onClick={(event) => handleLinkClick(event, "/")}
              className="inline-flex shrink-0 items-center gap-2.5 text-[var(--a3-ink)] transition-opacity hover:opacity-75"
            >
              <A3FlowMark className="size-5 shrink-0" strokeWidth={12} />
              <span className="font-display text-[1.05rem] font-semibold tracking-[-0.02em]">
                {BRAND.name}
              </span>
            </a>

            {!isHome && breadcrumbs.length > 0 ? (
              <>
                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px shrink-0 bg-[var(--a3-line-strong)] sm:block"
                />
                <nav
                  aria-label="Breadcrumb"
                  className="hidden min-w-0 items-center sm:flex"
                >
                  <ol className="m-0 flex list-none items-center gap-2 p-0 text-[0.8125rem]">
                    {breadcrumbs.map((crumb, idx) => {
                      const isLast = idx === breadcrumbs.length - 1;
                      return (
                        <li
                          key={`${crumb.label}-${idx}`}
                          className="flex min-w-0 items-center gap-2"
                        >
                          {idx > 0 ? (
                            <span
                              aria-hidden="true"
                              className="select-none text-[var(--a3-mute)]/55"
                            >
                              /
                            </span>
                          ) : null}
                          {crumb.href && !isLast ? (
                            <a
                              href={crumb.href}
                              onClick={(event) =>
                                handleLinkClick(event, crumb.href!)
                              }
                              className="whitespace-nowrap text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
                            >
                              {crumb.label}
                            </a>
                          ) : (
                            <span
                              aria-current={isLast ? "page" : undefined}
                              className="truncate font-medium text-[var(--a3-ink)]"
                            >
                              {crumb.label}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </>
            ) : null}
          </div>

          {/* Center Floating Pill Nav (Home Landing Page Only) */}
          {isHome ? (
            <nav
              aria-label="Primary"
              className="hidden lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
              onMouseLeave={() => setHoveredNav(null)}
            >
              <ul className="m-0 flex list-none items-center gap-0.5 rounded-full bg-[var(--a3-ink)] px-2 py-1.5 text-[var(--a3-on-ink)] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.35)]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href} className="relative">
                    <a
                      href={item.href}
                      onClick={(event) => handleLinkClick(event, item.href)}
                      onMouseEnter={() => setHoveredNav(item.href)}
                      onFocus={() => setHoveredNav(item.href)}
                      className="relative z-10 inline-flex items-center rounded-full px-4 py-1.5 text-[0.8125rem] font-medium tracking-[-0.01em] text-[var(--a3-on-ink)]/82 transition-colors hover:text-[var(--a3-on-ink)]"
                    >
                      {hoveredNav === item.href ? (
                        <motion.span
                          layoutId="header-nav-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-[var(--a3-on-ink)]/14"
                        />
                      ) : null}
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--a3-line-strong)] bg-[var(--a3-bg)]/90 text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-ink)]"
            >
              {theme === "light" ? (
                <Moon aria-hidden="true" className="size-4" />
              ) : (
                <Sun aria-hidden="true" className="size-4" />
              )}
            </button>

            <MagneticButton className="hidden sm:inline-flex" strength={0.18}>
              <a
                href={NAV_CTA.href}
                onClick={(event) => handleLinkClick(event, NAV_CTA.href)}
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-1.5 pl-4 pr-1.5 text-[0.8125rem] font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-88"
              >
                <span>{NAV_CTA.label}</span>
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)]">
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            </MagneticButton>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--a3-line-strong)] bg-[var(--a3-bg)]/90 px-4 text-[0.8125rem] font-medium text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-ink)] ${
                isHome ? "lg:hidden" : ""
              }`}
            >
              <Menu aria-hidden="true" className="size-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Compact Mobile Breadcrumb Row on Subpages */}
        {!isHome && breadcrumbs.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="border-t border-[var(--a3-line)] px-[5vw] py-2.5 sm:hidden"
          >
            <ol className="m-0 flex list-none items-center gap-2 overflow-x-auto p-0 text-xs">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li
                    key={`mobile-${crumb.label}-${idx}`}
                    className="flex shrink-0 items-center gap-2"
                  >
                    {idx > 0 ? (
                      <span
                        aria-hidden="true"
                        className="select-none text-[var(--a3-mute)]/55"
                      >
                        /
                      </span>
                    ) : null}
                    {crumb.href && !isLast ? (
                      <a
                        href={crumb.href}
                        onClick={(event) => handleLinkClick(event, crumb.href!)}
                        className="whitespace-nowrap text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
                      >
                        {crumb.label}
                      </a>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="whitespace-nowrap font-medium text-[var(--a3-ink)]"
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
      </motion.header>

      {/* Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={dialogRef}
            key="mobile-nav-overlay"
            data-lenis-prevent
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.34, ease: STUDIO_EASE }}
            className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto bg-[var(--a3-footer-bg)] px-[6vw] py-6 text-[var(--a3-footer-ink)]"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-between gap-4">
              <a
                href="/"
                onClick={(event) => {
                  setMenuOpen(false);
                  handleLinkClick(event, "/");
                }}
                className="inline-flex items-center gap-2.5 text-[var(--a3-footer-ink)]"
              >
                <A3FlowMark className="size-5" strokeWidth={12} />
                <span className="font-display text-lg font-semibold tracking-[-0.02em]">
                  {BRAND.name}
                </span>
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--a3-footer-line)] text-[var(--a3-footer-ink)] transition-colors hover:border-[var(--a3-footer-ink)]"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>

            <nav aria-label="Overlay" className="my-auto py-8">
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {OVERLAY_LINKS.map((item, idx) => {
                  const isCurrent = currentRoute.path === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.05 + idx * 0.04,
                        ease: STUDIO_EASE,
                      }}
                      className="border-b border-[var(--a3-footer-line)]"
                    >
                      <a
                        href={item.href}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={(event) => {
                          setMenuOpen(false);
                          start();
                          if (item.href.startsWith("#")) {
                            event.preventDefault();
                            window.requestAnimationFrame(() => {
                              window.requestAnimationFrame(() => {
                                scrollToHash(item.href);
                              });
                            });
                            return;
                          }
                          handleLinkClick(event, item.href);
                        }}
                        className={`group flex items-baseline justify-between gap-4 py-4 font-display text-[clamp(2rem,8.5vw,3.5rem)] font-medium tracking-[-0.03em] text-[var(--a3-footer-ink)] transition-opacity ${
                          isCurrent ? "opacity-100" : "opacity-80 hover:opacity-100"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-sans text-xs font-normal tracking-wider text-[var(--a3-footer-mute)] tabular-nums">
                          {item.index}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--a3-footer-line)] pt-5 text-sm">
              <a
                href={CONTACT_CONTENT.fiverrUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--a3-footer-ink)] underline underline-offset-4"
              >
                <span>{CONTACT_CONTENT.fiverrLabel}</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className="text-[var(--a3-footer-mute)] hover:text-[var(--a3-footer-ink)]"
              >
                {CONTACT_CONTENT.email}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
