import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MouseEvent, PointerEvent } from "react";
import {
  BRAND,
  CONTACT_CONTENT,
  FOOTER_CONTENT,
  NAV_ITEMS,
} from "../../data/a3flowContent";
import { useReducedMotion } from "../../lib/motion";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface FooterProps {
  currentRoute?: "/" | "/works";
  onNavigate?: (path: "/" | "/works", hash?: string) => void;
}

export function Footer({ currentRoute = "/", onNavigate }: FooterProps) {
  const { handleAnchor } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const handleFooterLink = (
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
    if (currentRoute === "/works" && onNavigate) {
      event.preventDefault();
      if (href === "#works") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        onNavigate("/", href);
      }
      return;
    }
    handleAnchor(event);
  };

  const sx = useMotionValue(50);
  const sy = useMotionValue(35);
  const springX = useSpring(sx, { stiffness: 90, damping: 24, mass: 0.6 });
  const springY = useSpring(sy, { stiffness: 90, damping: 24, mass: 0.6 });
  const spotX = useTransform(springX, [0, 100], ["-22%", "22%"]);
  const spotY = useTransform(springY, [0, 100], ["-18%", "18%"]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    sx.set(((event.clientX - rect.left) / rect.width) * 100);
    sy.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <footer
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden bg-[var(--a3-footer-bg)] px-[5vw] pb-10 pt-14 text-[var(--a3-footer-ink)] sm:pt-20 md:sticky md:bottom-0 md:z-0"
    >
      {/* Damped Cursor-Reactive Monochrome Ambient Studio Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          style={
            reducedMotion
              ? {
                  background:
                    "radial-gradient(ellipse 46% 58% at 52% 38%, rgba(242,241,236,0.12) 0%, rgba(168,167,161,0.04) 45%, transparent 74%)",
                }
              : {
                  x: spotX,
                  y: spotY,
                  background:
                    "radial-gradient(ellipse 44% 56% at 50% 42%, rgba(242,241,236,0.15) 0%, rgba(168,167,161,0.05) 45%, transparent 74%)",
                }
          }
          className="absolute inset-[-15%]"
        />
        <div
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 18% 95%, rgba(242, 241, 236, 0.07) 0%, transparent 72%)",
          }}
          className="absolute inset-0"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-16 lg:gap-24">
        {/* Monumental Edge-to-Edge Wordmark */}
        <div className="-mx-[1vw] select-none overflow-hidden">
          <div
            aria-hidden="true"
            className="text-center font-display text-[20vw] font-bold leading-[0.84] tracking-[-0.048em] text-[var(--a3-footer-ink)] sm:text-[18.5vw] lg:text-[17.5vw]"
          >
            A3Flow
            <span className="ml-[0.04em] inline-block align-top text-[0.34em] font-medium leading-[1.35]">
              ®
            </span>
          </div>
        </div>

        {/* Clean 3-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-12 border-t border-[var(--a3-footer-line)] pt-10 md:grid-cols-12">
          <div className="flex flex-col gap-3 md:col-span-5">
            <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
              About
            </h3>
            <p className="m-0 max-w-sm text-sm leading-[1.68] text-[var(--a3-footer-soft)]">
              {FOOTER_CONTENT.description}
            </p>
            <p className="m-0 pt-1 font-display text-sm font-medium text-[var(--a3-footer-ink)]">
              {FOOTER_CONTENT.statement}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-3 md:col-span-3 md:col-start-7"
          >
            <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
              Studio
            </h3>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={
                      currentRoute === "/works" && item.href === "#works"
                        ? "/works"
                        : item.href
                    }
                    onClick={(event) => handleFooterLink(event, item.href)}
                    className="text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(event) => handleFooterLink(event, "#contact")}
                  className="text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h3 className="m-0 text-xs font-medium text-[var(--a3-footer-mute)]">
              Commission
            </h3>
            <div className="flex flex-col items-start gap-2.5 text-sm">
              <a
                href={CONTACT_CONTENT.fiverrUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--a3-footer-ink)] transition-opacity hover:opacity-75"
              >
                <span>Commission via Fiverr</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
              <a
                href={`mailto:${FOOTER_CONTENT.email}`}
                className="text-[var(--a3-footer-soft)] transition-colors hover:text-[var(--a3-footer-ink)]"
              >
                {FOOTER_CONTENT.email}
              </a>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {FOOTER_CONTENT.channels
                  .filter((c) => c.label !== "Fiverr")
                  .map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[var(--a3-footer-mute)] transition-colors hover:text-[var(--a3-footer-ink)]"
                    >
                      {channel.label}
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Rule */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--a3-footer-line)] pt-6 text-xs text-[var(--a3-footer-mute)]">
          <span>{FOOTER_CONTENT.copyright}</span>
          <span>
            {BRAND.category} · {FOOTER_CONTENT.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
