import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import {
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  BRAND,
  FOOTER_CONTENT,
  NAV_ITEMS,
} from "../../data/a3flowContent";
import { useMediaQuery, useReducedMotion } from "../../lib/motion";
import { A3FlowMark } from "../brand/A3FlowMark";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

const WORDMARK_GLYPHS = ["A", "3", "F", "l", "o", "w"] as const;

function formatStudioClock(): { time: string; year: string } {
  const now = new Date();
  let time = "WIB";
  let year = String(now.getFullYear());
  try {
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    time = `${formatted} WIB`;
  } catch {
    time = "WIB";
  }
  try {
    year = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
    }).format(now);
  } catch {
    year = String(now.getFullYear());
  }
  return { time, year };
}

function useFooterClock(): { time: string; year: string } {
  const [clock, setClock] = useState<{ time: string; year: string }>(() =>
    formatStudioClock()
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(formatStudioClock());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return clock;
}

function useCopyText(value: string) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2200);
    } catch {
      setCopied(false);
    }
  }, [value]);

  return { copied, copy };
}

export function Footer({ onNavigate }: FooterProps) {
  const { handleAnchor, scrollToY } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const allowGlow = finePointer && !reducedMotion;
  const { time: studioTime, year: studioYear } = useFooterClock();
  const { copied, copy } = useCopyText(FOOTER_CONTENT.email);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const handleNav = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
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
      onNavigate(href);
      return;
    }
    handleAnchor(event);
  };

  const handleWordmarkPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!allowGlow || !glowRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    glowRef.current.style.background = `radial-gradient(420px circle at ${x}px ${y}px, rgba(255,214,146,0.11), transparent 70%)`;
    glowRef.current.style.opacity = "1";
  };

  const handleWordmarkPointerLeave = () => {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = "0";
  };

  return (
    <footer
      className={`relative z-0 border-t border-[var(--a3-footer-line)] bg-[var(--a3-footer-bg)] text-[var(--a3-footer-ink)] ${
        reducedMotion ? "" : "lg:sticky lg:bottom-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 pb-10 pt-14 sm:px-8 md:pt-16 lg:px-[5vw] lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="flex flex-col gap-5">
              <p className="m-0 font-display text-[clamp(1.85rem,3.3vw,2.85rem)] font-light leading-[1.06] tracking-[-0.03em] text-[var(--a3-footer-ink)]">
                {FOOTER_CONTENT.statement}
              </p>
              <p className="m-0 max-w-md text-sm leading-[1.68] text-[var(--a3-footer-soft)]">
                {FOOTER_CONTENT.description}
              </p>
            </div>

            <div className="flex flex-col">
              <button
                type="button"
                onClick={copy}
                aria-label={`Copy ${FOOTER_CONTENT.email}`}
                className="group inline-flex min-h-11 w-fit cursor-pointer items-center gap-4 border-0 border-b border-[var(--a3-footer-line)] bg-transparent px-0 pb-2 text-left text-[var(--a3-footer-ink)] transition-colors duration-300 hover:border-[var(--a3-footer-ink)] focus-visible:outline-[var(--a3-footer-ink)]"
              >
                <span className="font-display text-[clamp(1.15rem,1.9vw,1.5rem)] font-light tracking-[-0.02em]">
                  {FOOTER_CONTENT.email}
                </span>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none transition-colors duration-300 ${
                    copied
                      ? "border-[var(--a3-lime)] bg-[var(--a3-lime)] text-[var(--a3-lime-on)]"
                      : "border-[var(--a3-footer-line)] text-[var(--a3-footer-soft)] group-hover:border-[var(--a3-footer-ink)] group-hover:text-[var(--a3-footer-ink)]"
                  }`}
                >
                  {copied ? (
                    <Check aria-hidden="true" className="size-3" />
                  ) : (
                    <Copy aria-hidden="true" className="size-3" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </span>
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <nav
              aria-label="Footer navigation"
              className="flex flex-col gap-3"
            >
              <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
                Index
              </h3>
              <ul className="m-0 flex list-none flex-col p-0 text-sm">
                <li>
                  <a
                    href="/"
                    onClick={(event) => handleNav(event, "/")}
                    className="inline-flex min-h-11 items-center text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)] focus-visible:outline-[var(--a3-footer-ink)]"
                  >
                    Home
                  </a>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(event) => handleNav(event, item.href)}
                      className="inline-flex min-h-11 items-center text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)] focus-visible:outline-[var(--a3-footer-ink)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    onClick={(event) => handleNav(event, "#contact")}
                    className="inline-flex min-h-11 items-center text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)] focus-visible:outline-[var(--a3-footer-ink)]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex flex-col gap-3">
              <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
                Connect
              </h3>
              <ul className="m-0 flex list-none flex-col p-0 text-sm">
                {FOOTER_CONTENT.channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex min-h-11 items-center gap-1.5 text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)] focus-visible:outline-[var(--a3-footer-ink)]"
                    >
                      <span>{channel.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 flex flex-row items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end sm:text-right">
              <div className="flex flex-col gap-1 sm:items-end">
                <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
                  Studio
                </h3>
                <span className="inline-flex items-center gap-2 text-xs text-[var(--a3-footer-soft)] tabular-nums">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-[var(--a3-lime)]"
                  />
                  <span>Indonesia · {studioTime}</span>
                </span>
                <span className="text-xs text-[var(--a3-footer-mute)]">
                  Open worldwide
                </span>
              </div>

              <button
                type="button"
                onClick={() => scrollToY(0)}
                aria-label="Back to top"
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--a3-footer-line)] bg-transparent text-[var(--a3-footer-soft)] transition-colors duration-300 hover:border-[var(--a3-footer-ink)] hover:bg-[var(--a3-footer-ink)] hover:text-[var(--a3-footer-bg)] focus-visible:outline-[var(--a3-footer-ink)]"
              >
                <ArrowUp aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--a3-footer-line)]">
        <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-[var(--a3-footer-mute)] sm:px-8 lg:px-[5vw]">
          <div className="inline-flex items-center gap-2.5">
            <A3FlowMark
              className="size-4 shrink-0 text-[var(--a3-footer-ink)]"
              strokeWidth={12}
            />
            <span>
              © {studioYear} {FOOTER_CONTENT.copyrightSuffix}
            </span>
          </div>
          <span>{BRAND.category}</span>
          <span className="hidden sm:inline">Three as One</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        onPointerMove={handleWordmarkPointerMove}
        onPointerLeave={handleWordmarkPointerLeave}
        className="relative overflow-hidden px-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-2 md:px-[3vw] md:pb-0"
      >
        {allowGlow ? (
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
          />
        ) : null}

        <div className="relative flex w-full select-none items-start justify-center whitespace-nowrap font-display text-[clamp(4.1rem,20.5vw,21rem)] font-bold leading-[0.82] tracking-[-0.04em] text-[var(--a3-footer-ink)] md:translate-y-[12%]">
          {WORDMARK_GLYPHS.map((glyph, index) => (
            <span key={`${glyph}-${index}`} className="a3-hero-glyph">
              {glyph}
            </span>
          ))}
          <sup className="ml-[0.04em] mt-[0.12em] self-start font-display text-[0.22em] font-medium leading-none tracking-normal text-[var(--a3-footer-mute)]">
            ®
          </sup>
        </div>
      </div>
    </footer>
  );
}
