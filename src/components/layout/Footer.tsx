import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import {
  type MouseEvent,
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
import { useReducedMotion } from "../../lib/motion";
import { A3FlowMark } from "../brand/A3FlowMark";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

function formatStudioTime(): string {
  try {
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
    return `${formatted} WIB`;
  } catch {
    return "WIB";
  }
}

function useFooterClock(): string {
  const [time, setTime] = useState<string>(() => formatStudioTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(formatStudioTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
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
  const { handleAnchor } = useSmoothScroll();
  const reducedMotion = useReducedMotion();
  const studioTime = useFooterClock();
  const { copied, copy } = useCopyText(FOOTER_CONTENT.email);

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

  return (
    <footer className="relative bg-[var(--a3-footer-bg)] text-[var(--a3-footer-ink)]">
      {/* Top Asymmetric 12-Column Blueprint Row */}
      <div className="grid grid-cols-1 border-y border-[var(--a3-footer-line)] px-[5vw] md:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--a3-footer-line)] py-12 md:col-span-6 md:border-b-0 md:border-r md:pr-10">
          <p className="m-0 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.06] tracking-[-0.03em] text-[var(--a3-footer-ink)]">
            {FOOTER_CONTENT.statement}
          </p>
          <p className="m-0 max-w-md text-sm leading-[1.68] text-[var(--a3-footer-soft)]">
            {FOOTER_CONTENT.description}
          </p>
        </div>

        <div className="grid grid-cols-2 md:col-span-6">
          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-3 border-r border-[var(--a3-footer-line)] py-12 pr-6 md:pl-10"
          >
            <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
              Pages
            </h3>
            <ul className="m-0 flex list-none flex-col p-0 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNav(event, item.href)}
                    className="inline-flex min-h-[44px] items-center text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(event) => handleNav(event, "#contact")}
                  className="inline-flex min-h-[44px] items-center text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col justify-between gap-6 py-12 pl-6 md:pl-10">
            <div className="flex flex-col gap-3">
              <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
                Channels
              </h3>
              <ul className="m-0 flex list-none flex-col p-0 text-sm">
                {FOOTER_CONTENT.channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)]"
                    >
                      <span>{channel.label}</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? "auto" : "smooth",
                })
              }
              className="inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-xs font-medium text-[var(--a3-footer-mute)] transition-colors hover:text-[var(--a3-footer-ink)]"
            >
              <span>Back to top</span>
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Middle Full-Bleed Interactive Copy-Email Band */}
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${FOOTER_CONTENT.email}`}
        className="group flex w-full cursor-pointer items-center justify-between gap-6 border-0 border-b border-[var(--a3-footer-line)] bg-transparent px-[5vw] py-10 text-left text-[var(--a3-footer-ink)] transition-colors duration-300 hover:bg-[var(--a3-footer-ink)] hover:text-[var(--a3-footer-bg)] focus-visible:outline-offset-[-3px] sm:py-14"
      >
        <span className="break-all font-display text-[clamp(1.35rem,4.6vw,4.5rem)] font-light leading-[1] tracking-[-0.034em] sm:break-normal">
          {FOOTER_CONTENT.email}
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 text-xs font-medium">
          {copied ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy
              aria-hidden="true"
              className="size-4 opacity-70 transition-opacity group-hover:opacity-100"
            />
          )}
          <span className="hidden sm:inline">
            {copied ? "Copied" : "Click to copy"}
          </span>
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard." : ""}
      </span>

      {/* Bottom Legal & Live Time Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-[5vw] py-6 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-xs text-[var(--a3-footer-mute)] md:pb-6">
        <div className="inline-flex items-center gap-2.5">
          <A3FlowMark
            className="size-4 shrink-0 text-[var(--a3-footer-ink)]"
            strokeWidth={12}
          />
          <span>{FOOTER_CONTENT.copyright}</span>
        </div>
        <span>{BRAND.category}</span>
        <span className="inline-flex items-center gap-2 tabular-nums">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[var(--a3-lime)]"
          />
          <span>Indonesia · {studioTime}</span>
        </span>
      </div>

      {/* Signature 85/15 Swiss Composition Ratio Strip */}
      <div
        aria-hidden="true"
        className="grid h-[3px] w-full grid-cols-[85fr_5fr_5fr_5fr]"
      >
        <span className="bg-[var(--a3-footer-line)]" />
        <span className="bg-[var(--a3-vermilion)]" />
        <span className="bg-[var(--a3-lime)]" />
        <span className="bg-[var(--a3-cobalt)]" />
      </div>
    </footer>
  );
}
