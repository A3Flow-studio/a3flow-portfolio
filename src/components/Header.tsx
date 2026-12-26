import { ArrowRight, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  type A3Theme,
  BRAND,
  CONTACT_CONTENT,
  NAV_CTA,
  NAV_ITEMS,
} from "../data/a3flowContent";
import { handleAnchorClick } from "../lib/motion";
import { A3FlowMark } from "./A3FlowMark";

interface HeaderProps {
  theme: A3Theme;
  onToggleTheme: () => void;
}

const OVERLAY_LINKS = [
  { label: "Selected Works", href: "#works", index: "01" },
  { label: "Expertise", href: "#expertise", index: "02" },
  { label: "Studio", href: "#studio", index: "03" },
  { label: "Experimental Lab", href: "#lab", index: "04" },
  { label: "Approach", href: "#approach", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
] as const;

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const nextThemeLabel =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
          scrolled
            ? "border-b border-[var(--a3-line)] bg-[var(--a3-bg)]/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="relative flex items-center justify-between gap-4 px-[5vw] py-4 sm:py-5">
          {/* Left Wordmark */}
          <a
            href="#top"
            onClick={handleAnchorClick}
            className="inline-flex shrink-0 items-center gap-2.5 text-[var(--a3-ink)] transition-opacity hover:opacity-75"
          >
            <A3FlowMark className="size-5 shrink-0" strokeWidth={12} />
            <span className="font-display text-[1.05rem] font-semibold tracking-[-0.02em]">
              {BRAND.name}
            </span>
          </a>

          {/* Center Floating Pill Nav (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2"
          >
            <ul className="m-0 flex list-none items-center gap-0.5 rounded-full bg-[var(--a3-ink)] px-2 py-1.5 text-[var(--a3-on-ink)] shadow-[0_10px_28px_-14px_rgba(0,0,0,0.35)]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleAnchorClick}
                    className="inline-flex items-center rounded-full px-4 py-1.5 text-[0.8125rem] font-medium tracking-[-0.01em] text-[var(--a3-on-ink)]/82 transition-colors hover:bg-[var(--a3-on-ink)]/12 hover:text-[var(--a3-on-ink)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--a3-line-strong)] bg-[var(--a3-bg)]/70 text-[var(--a3-ink)] backdrop-blur-sm transition-colors hover:border-[var(--a3-ink)]"
            >
              {theme === "light" ? (
                <Moon aria-hidden="true" className="size-4" />
              ) : (
                <Sun aria-hidden="true" className="size-4" />
              )}
            </button>

            <a
              href={NAV_CTA.href}
              onClick={handleAnchorClick}
              className="hidden items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-1.5 pl-4 pr-1.5 text-[0.8125rem] font-medium text-[var(--a3-on-ink)] transition-opacity hover:opacity-88 sm:inline-flex"
            >
              <span>{NAV_CTA.label}</span>
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)]">
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--a3-line-strong)] bg-[var(--a3-bg)]/75 px-4 text-[0.8125rem] font-medium text-[var(--a3-ink)] backdrop-blur-sm transition-colors hover:border-[var(--a3-ink)] lg:hidden"
            >
              <Menu aria-hidden="true" className="size-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Mobile Navigation Overlay */}
      {menuOpen ? (
        <div
          className="a3-overlay-panel fixed inset-0 z-[80] flex flex-col justify-between bg-[var(--a3-footer-bg)] px-[6vw] py-6 text-[var(--a3-footer-ink)]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              onClick={(event) => {
                setMenuOpen(false);
                handleAnchorClick(event);
              }}
              className="inline-flex items-center gap-2.5 text-[var(--a3-footer-ink)]"
            >
              <A3FlowMark className="size-5" strokeWidth={12} />
              <span className="font-display text-lg font-semibold tracking-[-0.02em]">
                {BRAND.name}
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--a3-footer-line)] text-[var(--a3-footer-ink)] transition-colors hover:border-[var(--a3-footer-ink)]"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <nav aria-label="Mobile" className="my-auto py-8">
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {OVERLAY_LINKS.map((item) => (
                <li
                  key={item.href}
                  className="border-b border-[var(--a3-footer-line)]"
                >
                  <a
                    href={item.href}
                    onClick={(event) => {
                      setMenuOpen(false);
                      handleAnchorClick(event);
                    }}
                    className="group flex items-baseline justify-between gap-4 py-4 font-display text-[clamp(2rem,8.5vw,3.5rem)] font-medium tracking-[-0.03em] text-[var(--a3-footer-ink)] transition-opacity hover:opacity-75"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs font-normal tracking-wider text-[var(--a3-footer-mute)] tabular-nums">
                      {item.index}
                    </span>
                  </a>
                </li>
              ))}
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
        </div>
      ) : null}
    </>
  );
}
