import { ArrowRight, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import {
  type A3Theme,
  BRAND,
  CONTACT_CONTENT,
  NAV_CTA,
  NAV_ITEMS,
} from "../../data/a3flowContent";
import type { ResolvedRoute } from "../../lib/routes";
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

const CALM_NAV_EASE = [0.16, 1, 0.3, 1] as const;

const OVERLAY_LINKS = [
  { label: "Home", href: "/", index: "01" },
  { label: "Works", href: "/works", index: "02" },
  { label: "Services", href: "/services", index: "03" },
  { label: "About", href: "/about", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
] as const;

function isNavItemActive(route: ResolvedRoute, href: string): boolean {
  if (href === "/works") {
    return route.kind === "works" || route.kind === "work-detail";
  }
  if (href === "/services") {
    return route.kind === "services" || route.kind === "service-detail";
  }
  if (href === "/about") return route.kind === "about";
  return false;
}

export function Header({
  theme,
  ready = true,
  hidden = false,
  currentRoute,
  onNavigate,
  onToggleTheme,
}: HeaderProps) {
  const { handleAnchor, scrollToHash, stop, start } = useSmoothScroll();
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [hasRevealedOnce, setHasRevealedOnce] = useState(false);
  const [homeActiveHref, setHomeActiveHref] = useState<string | null>(null);
  const lastScrollYRef = useRef(0);
  const scrollIdleTimerRef = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ready) return;
    const timerId = window.setTimeout(() => {
      setHasRevealedOnce(true);
    }, 1050);
    return () => window.clearTimeout(timerId);
  }, [ready]);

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

      if (Math.abs(currentY - lastScrollYRef.current) >= 6) {
        setIsScrolling(true);
        if (scrollIdleTimerRef.current !== null) {
          window.clearTimeout(scrollIdleTimerRef.current);
        }
        scrollIdleTimerRef.current = window.setTimeout(() => {
          setIsScrolling(false);
          scrollIdleTimerRef.current = null;
        }, 620);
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
    if (currentRoute.kind !== "home") {
      setHomeActiveHref(null);
      return;
    }

    const targets: Array<{ el: HTMLElement; href: string }> = [];
    const worksEl = document.getElementById("works");
    const servicesEl = document.getElementById("services");
    if (worksEl) targets.push({ el: worksEl, href: "/works" });
    if (servicesEl) targets.push({ el: servicesEl, href: "/services" });
    if (targets.length === 0) return;

    const visibleMap = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href =
            entry.target.id === "works" ? "/works" : "/services";
          visibleMap.set(href, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestHref: string | null = null;
        let bestRatio = 0;
        for (const [href, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestHref = href;
          }
        }
        setHomeActiveHref(bestRatio >= 0.08 ? bestHref : null);
      },
      { threshold: [0, 0.08, 0.1, 0.25, 0.5], rootMargin: "-15% 0px -30% 0px" }
    );

    targets.forEach((t) => observer.observe(t.el));
    return () => observer.disconnect();
  }, [currentRoute.kind]);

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
  const introOffset = hasRevealedOnce ? 0 : 0.14;
  const showProgressRail = scrolled && !isVisible && !hidden && !menuOpen;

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

  const showBottomPill = ready && !menuOpen;

  const isMobilePillActive = (href: string): boolean => {
    if (currentRoute.kind === "home") {
      return homeActiveHref === href;
    }
    return isNavItemActive(currentRoute, href);
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: showProgressRail ? 1 : 0 }}
        transition={{ duration: 0.42, ease: CALM_NAV_EASE }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[51] h-[1.5px] bg-[var(--a3-line)]"
      >
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-full w-full origin-left bg-[var(--a3-ink)]/55"
        />
      </motion.div>

      <header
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
        className={`fixed inset-x-0 top-0 z-50 ${
          !isVisible ? "pointer-events-none" : ""
        }`}
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            clipPath:
              isVisible && scrolled
                ? "inset(0% 0% 0% 0%)"
                : "inset(0% 0% 100% 0%)",
            opacity: isVisible && scrolled ? 1 : 0,
          }}
          transition={{
            duration: isVisible ? 0.72 : 0.48,
            delay: isVisible ? 0 : 0.05,
            ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
          }}
          className="pointer-events-none absolute inset-0 -z-10 bg-[var(--a3-bg)]/88 backdrop-blur-md"
        />

        <div className="relative mx-auto flex w-full max-w-[1680px] items-center justify-between gap-3 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 sm:gap-4 sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] sm:pt-[max(1.25rem,env(safe-area-inset-top))] sm:pb-5 lg:pl-[max(5vw,env(safe-area-inset-left))] lg:pr-[max(5vw,env(safe-area-inset-right))]">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={
              isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }
            }
            transition={{
              duration: isVisible ? 0.74 : 0.44,
              delay: isVisible ? introOffset + 0.08 : 0.04,
              ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
            }}
          >
            <a
              href="/"
              onClick={(event) => handleLinkClick(event, "/")}
              className="inline-flex shrink-0 items-center gap-2.5 text-[var(--a3-ink)] transition-opacity hover:opacity-75"
            >
              <A3FlowMark
                className="size-5 shrink-0"
                strokeWidth={12}
                drawn={isVisible}
              />
              <span className="overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: "115%" }}
                  animate={isVisible ? { y: "0%" } : { y: "115%" }}
                  transition={{
                    duration: isVisible ? 0.64 : 0.32,
                    delay: isVisible ? introOffset + 0.2 : 0,
                    ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
                  }}
                  className="block font-display text-[1.05rem] font-semibold tracking-[-0.02em]"
                >
                  {BRAND.name}
                </motion.span>
              </span>
            </a>
          </motion.div>

          <nav
            aria-label="Primary"
            className="hidden lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
            onMouseLeave={() => setHoveredNav(null)}
          >
            <div className="relative flex items-center px-2 py-1.5">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0.42, scaleY: 0.72, opacity: 0, y: -12 }}
                animate={
                  isVisible
                    ? { scaleX: 1, scaleY: 1, opacity: 1, y: 0 }
                    : { scaleX: 0.42, scaleY: 0.72, opacity: 0, y: -12 }
                }
                transition={{
                  duration: isVisible ? 0.76 : 0.48,
                  delay: isVisible ? introOffset + 0.04 : 0.05,
                  ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
                }}
                className="pointer-events-none absolute inset-0 rounded-full bg-[var(--a3-ink)] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.35)]"
              />

              <ul className="relative z-10 m-0 flex list-none items-center gap-0.5 p-0 text-[var(--a3-on-ink)]">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = isNavItemActive(currentRoute, item.href);
                  const isHovered = hoveredNav === item.href;
                  return (
                    <li
                      key={item.href}
                      className="relative overflow-hidden rounded-full"
                    >
                      <motion.a
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={(event) => handleLinkClick(event, item.href)}
                        onMouseEnter={() => setHoveredNav(item.href)}
                        onFocus={() => setHoveredNav(item.href)}
                        initial={{ y: "-115%", opacity: 0 }}
                        animate={
                          isVisible
                            ? { y: "0%", opacity: 1 }
                            : { y: "-115%", opacity: 0 }
                        }
                        transition={{
                          duration: isVisible ? 0.62 : 0.3,
                          delay: isVisible ? introOffset + 0.14 + idx * 0.065 : 0,
                          ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
                        }}
                        className={`group relative z-10 inline-flex items-center rounded-full px-4 py-1.5 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors ${
                          isActive
                            ? "text-[var(--a3-ink)]"
                            : "text-[var(--a3-on-ink)]/82 hover:text-[var(--a3-on-ink)]"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="header-nav-active"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-full bg-[var(--a3-on-ink)]"
                          />
                        ) : isHovered ? (
                          <motion.span
                            layoutId="header-nav-hover"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-full bg-[var(--a3-on-ink)]/14"
                          />
                        ) : null}
                        <span className="relative block overflow-hidden py-[1px] leading-[1.2]">
                          <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0">
                            {item.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 motion-reduce:hidden"
                          >
                            {item.label}
                          </span>
                        </span>
                      </motion.a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={
              isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }
            }
            transition={{
              duration: isVisible ? 0.74 : 0.44,
              delay: isVisible ? introOffset + 0.1 : 0.04,
              ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
            }}
            className="flex shrink-0 items-center gap-2 sm:gap-2.5"
          >
            <motion.button
              type="button"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              initial={{ rotate: -40, scale: 0.82 }}
              animate={
                isVisible
                  ? { rotate: 0, scale: 1 }
                  : { rotate: -40, scale: 0.82 }
              }
              transition={{
                duration: isVisible ? 0.68 : 0.38,
                delay: isVisible ? introOffset + 0.16 : 0,
                ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
              }}
              whileTap={{ scale: 0.92 }}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--a3-line-strong)] bg-[var(--a3-bg)]/90 text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-ink)] lg:size-10"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.22, ease: STUDIO_EASE }}
                  className="inline-flex items-center justify-center"
                >
                  {theme === "light" ? (
                    <Moon aria-hidden="true" className="size-4" />
                  ) : (
                    <Sun aria-hidden="true" className="size-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <MagneticButton className="hidden md:inline-flex" strength={0.18}>
              <motion.a
                href={NAV_CTA.href}
                onClick={(event) => handleLinkClick(event, NAV_CTA.href)}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-1.5 pl-4 pr-1.5 text-[0.8125rem] font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-88"
              >
                <span className="overflow-hidden py-0.5">
                  <motion.span
                    initial={{ y: "115%" }}
                    animate={isVisible ? { y: "0%" } : { y: "115%" }}
                    transition={{
                      duration: isVisible ? 0.62 : 0.3,
                      delay: isVisible ? introOffset + 0.2 : 0,
                      ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
                    }}
                    className="block"
                  >
                    {NAV_CTA.label}
                  </motion.span>
                </span>
                <motion.span
                  initial={{ scale: 0.35, rotate: -45 }}
                  animate={
                    isVisible
                      ? { scale: 1, rotate: 0 }
                      : { scale: 0.35, rotate: -45 }
                  }
                  transition={{
                    duration: isVisible ? 0.64 : 0.32,
                    delay: isVisible ? introOffset + 0.24 : 0,
                    ease: isVisible ? CALM_NAV_EASE : STUDIO_EASE,
                  }}
                  className="inline-flex size-7 items-center justify-center overflow-hidden rounded-full bg-[var(--a3-lime)] text-[var(--a3-lime-on)]"
                >
                  <span className="relative inline-flex size-3.5 overflow-hidden">
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
                    />
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute inset-0 size-3.5 -translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                    />
                  </span>
                </motion.span>
              </motion.a>
            </MagneticButton>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="hidden h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--a3-line-strong)] bg-[var(--a3-bg)]/90 px-4 text-[0.8125rem] font-medium text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-ink)] md:inline-flex lg:hidden"
            >
              <Menu aria-hidden="true" className="size-4" />
              <span>Menu</span>
            </button>
          </motion.div>
        </div>

        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scaleX: isVisible && scrolled ? 1 : 0,
            opacity: isVisible && scrolled ? 1 : 0,
          }}
          transition={{
            duration: isVisible ? 0.78 : 0.4,
            delay: isVisible ? 0.14 : 0,
            ease: CALM_NAV_EASE,
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-center bg-[var(--a3-line)]"
        />
      </header>

      <AnimatePresence>
        {showBottomPill ? (
          <motion.nav
            key="mobile-bottom-pill-nav"
            aria-label="Mobile primary navigation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.42, ease: CALM_NAV_EASE }}
            className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <div className="pointer-events-auto mx-auto flex w-full max-w-[372px] items-center justify-between gap-1 rounded-full border border-[var(--a3-footer-line)] bg-[var(--a3-footer-bg)]/95 p-1.5 pl-2 text-[var(--a3-footer-ink)] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md">
              <ul className="m-0 flex flex-1 list-none items-center justify-between gap-0.5 p-0">
                {NAV_ITEMS.map((item) => {
                  const active = isMobilePillActive(item.href);
                  return (
                    <li key={item.href} className="relative flex-1">
                      <a
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={(event) => handleLinkClick(event, item.href)}
                        className={`relative z-10 flex min-h-11 w-full items-center justify-center rounded-full px-3 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors ${
                          active
                            ? "text-[var(--a3-footer-ink)]"
                            : "text-[var(--a3-footer-ink)]/78 hover:text-[var(--a3-footer-ink)]"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="mobile-bottom-nav-active"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-full bg-[var(--a3-footer-ink)]/16"
                          />
                        ) : null}
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <motion.a
                href={NAV_CTA.href}
                onClick={(event) => handleLinkClick(event, NAV_CTA.href)}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                aria-label="Let's Talk — go to contact"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--a3-lime)] text-[var(--a3-lime-on)] transition-opacity hover:opacity-92"
              >
                <ArrowRight aria-hidden="true" className="size-4" />
              </motion.a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>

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
                  const isCurrent =
                    currentRoute.path === item.href ||
                    isNavItemActive(currentRoute, item.href);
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
                className="inline-flex min-h-11 items-center gap-1.5 text-[var(--a3-footer-ink)] underline underline-offset-4"
              >
                <span>{CONTACT_CONTENT.fiverrLabel}</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className="inline-flex min-h-11 items-center text-[var(--a3-footer-mute)] hover:text-[var(--a3-footer-ink)]"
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
