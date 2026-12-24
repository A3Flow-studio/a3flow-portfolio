import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CtaLink, NavItem, StrataTheme } from "../data/strataContent";
import { handleAnchorClick } from "../lib/motion";
import {
  BTN_PRIMARY,
  BTN_SOLID,
  CONTAINER_X,
  EASE_OUT_EXPO,
  FOCUS_RING,
  FONT_DISPLAY,
} from "../styles/strataTokens";

interface HeaderProps {
  brand: string;
  nav: NavItem[];
  cta: CtaLink;
  theme: StrataTheme;
  onToggleTheme: () => void;
  showThemeToggle: boolean;
}

export function Header({
  brand,
  nav,
  cta,
  theme,
  onToggleTheme,
  showThemeToggle,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const iconButtonClass = `inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-[color:var(--st-soft)] transition-[transform,color] duration-200 ${EASE_OUT_EXPO} hover:text-[color:var(--st-ink)] active:scale-[0.94] ${FOCUS_RING}`;

  return (
    <header
      data-stuck={scrolled || menuOpen}
      className="fixed inset-x-0 top-0 z-50 border-b border-solid border-transparent transition-[background-color,border-color] duration-300 data-[stuck=true]:border-[color:var(--st-line)] data-[stuck=true]:[background-color:color-mix(in_srgb,var(--st-bg)_88%,transparent)] data-[stuck=true]:backdrop-blur-md"
    >
      <nav
        aria-label="Main"
        className={`relative z-10 flex h-16 items-center justify-between ${CONTAINER_X}`}
      >
        <a
          href="#top"
          onClick={handleAnchorClick}
          className={`rounded-sm text-xl font-semibold tracking-[-0.03em] text-[color:var(--st-ink)] ${FONT_DISPLAY} ${FOCUS_RING}`}
        >
          {brand}
        </a>

        <ul className="m-0 hidden list-none items-center gap-8 p-0 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={handleAnchorClick}
                className={`rounded-sm text-sm font-light text-[color:var(--st-soft)] transition-colors duration-200 hover:text-[color:var(--st-ink)] ${FOCUS_RING}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-2">
          {showThemeToggle && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
              }
              className={iconButtonClass}
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" className="size-4" />
              ) : (
                <Moon aria-hidden="true" className="size-4" />
              )}
            </button>
          )}

          <span className="hidden md:block">
            <a
              href={cta.href}
              onClick={handleAnchorClick}
              className={`${BTN_SOLID} px-5 py-2.5`}
            >
              {cta.label}
            </a>
          </span>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="strata-mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`${iconButtonClass} md:hidden`}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="strata-mobile-menu"
        data-open={menuOpen}
        className={`fixed inset-x-0 bottom-0 top-16 h-[calc(100dvh-4rem)] bg-[color:var(--st-bg)] transition-[opacity,transform,visibility] duration-300 ${EASE_OUT_EXPO} data-[open=false]:invisible data-[open=false]:-translate-y-2 data-[open=false]:opacity-0 md:hidden ${CONTAINER_X}`}
      >
        <ul className="m-0 flex list-none flex-col gap-1 p-0 pt-6">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(event) => {
                  setMenuOpen(false);
                  handleAnchorClick(event);
                }}
                className={`block rounded-sm py-3 text-3xl font-light tracking-[-0.02em] text-[color:var(--st-ink)] ${FOCUS_RING}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={cta.href}
          onClick={(event) => {
            setMenuOpen(false);
            handleAnchorClick(event);
          }}
          className={`${BTN_PRIMARY} mt-8 w-full`}
        >
          {cta.label}
        </a>
      </div>
    </header>
  );
}
