import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clamp, handleAnchorClick, useReducedMotion } from "../lib/motion";

export function StudioReelSection() {
  const outerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const update = () => {
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(1);
        return;
      }
      const next = clamp(-rect.top / scrollable, 0, 1);
      setProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  // Smooth eased progress for capsule -> full-bleed expansion
  const eased =
    progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  const textFade = clamp(1 - progress * 2.4, 0, 1);
  const captionReveal = clamp((progress - 0.62) / 0.28, 0, 1);

  // Capsule geometry interpolates smoothly from centered aperture to full-bleed viewport
  const startW = 20; // vw
  const startH = 14; // vh
  const widthVw = startW + (100 - startW) * eased;
  const heightVh = startH + (100 - startH) * eased;
  const topPct = 43 - 43 * eased;
  const radiusPx = Math.round((1 - eased) * 160);

  return (
    <section
      ref={outerRef}
      aria-label="Studio reel"
      className="relative bg-[var(--a3-bg)]"
    >
      {/* Mobile & Reduced-Motion Static Showcase */}
      <div className="flex flex-col gap-8 px-[5vw] py-20 md:hidden">
        <h2 className="m-0 text-center font-display text-[clamp(2.75rem,12vw,4.5rem)] font-medium leading-[0.94] tracking-[-0.035em] text-[var(--a3-ink)]">
          Ideas in{" "}
          <span className="font-light text-[var(--a3-mute)]">Motion.</span>
        </h2>

        <div className="flex flex-col gap-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--a3-footer-bg)]">
            <img
              src="/images/studio-reel.jpg"
              alt="Sunlit minimalist European creative technology studio interior with clean shadows across a worktable"
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col items-start gap-4 pt-1">
            <p className="m-0 max-w-md text-[0.9375rem] leading-[1.58] text-[var(--a3-soft)]">
              Built by Three. Shipped as One. Design, engineering, and product
              thinking working as a single studio.
            </p>
            <a
              href="#works"
              onClick={handleAnchorClick}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--a3-ink)] py-2 pl-4 pr-2 text-xs font-medium text-[var(--a3-on-ink)]"
            >
              <span>Explore Selected Works</span>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--a3-on-ink)] text-[var(--a3-ink)]">
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Scroll-Expanding Inline Capsule -> Full-Bleed Cinema */}
      <div
        className={`hidden md:block ${
          reducedMotion ? "h-auto py-24 px-[5vw]" : "h-[230vh]"
        }`}
      >
        <div
          className={
            reducedMotion
              ? "relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[var(--a3-footer-bg)]"
              : "sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
          }
        >
          {/* Centered Monumental Split Headline */}
          {!reducedMotion ? (
            <h2
              style={{ opacity: textFade }}
              className="pointer-events-none absolute inset-0 z-10 m-0 flex flex-col items-center justify-center px-[5vw] text-center font-display text-[clamp(3.25rem,8vw,7.25rem)] font-medium leading-[0.9] tracking-[-0.038em] text-[var(--a3-ink)] will-change-[opacity,transform]"
            >
              <span
                style={{
                  transform: `translate3d(0, ${-eased * 110}px, 0)`,
                }}
                className="block whitespace-nowrap"
              >
                Ideas in
              </span>
              {/* Exact slot height reserved for centered expanding studio capsule */}
              <span aria-hidden="true" className="block h-[20vh] shrink-0" />
              <span
                style={{
                  transform: `translate3d(0, ${eased * 110}px, 0)`,
                }}
                className="block font-light text-[var(--a3-mute)]"
              >
                Motion.
              </span>
            </h2>
          ) : null}

          {/* Expanding Studio Capsule */}
          <div
            style={
              reducedMotion
                ? undefined
                : {
                    width: `${widthVw}vw`,
                    height: `${heightVh}vh`,
                    top: `${topPct}%`,
                    borderRadius: `${radiusPx}px`,
                  }
            }
            className={
              reducedMotion
                ? "relative size-full overflow-hidden"
                : "absolute left-1/2 z-20 -translate-x-1/2 overflow-hidden bg-[var(--a3-footer-bg)] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] will-change-[width,height,top,border-radius]"
            }
          >
            <img
              src="/images/studio-reel.jpg"
              alt="Sunlit minimalist European creative technology studio interior with clean geometric shadows"
              className="size-full object-cover"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `scale(${1.08 - eased * 0.08})`,
                    }
              }
            />

            {/* Subtle slow-drifting A3Flow triple-line architectural watermark */}
            <svg
              viewBox="0 0 1200 400"
              fill="none"
              aria-hidden="true"
              className="a3-reel-watermark pointer-events-none absolute -right-[8%] top-[10%] w-[70%] max-w-4xl text-white/18"
            >
              <path
                d="M 0 360 L 240 120 Q 290 70 370 70 L 1200 70"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                d="M 120 360 L 310 170 Q 350 130 415 130 L 1200 130"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                d="M 240 360 L 380 220 Q 410 190 460 190 L 1200 190"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>

            {/* Bottom Scrim & Manifesto Overlay */}
            <div
              aria-hidden="true"
              style={{ opacity: reducedMotion ? 1 : captionReveal }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-transparent"
            />
            <div
              style={{
                opacity: reducedMotion ? 1 : captionReveal,
                transform: reducedMotion
                  ? "none"
                  : `translate3d(0, ${(1 - captionReveal) * 20}px, 0)`,
              }}
              className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-6 px-[5vw] pb-[5vh] text-white"
            >
              <p className="m-0 max-w-lg font-display text-[clamp(1.25rem,2vw,1.875rem)] font-normal leading-[1.3] tracking-[-0.02em] text-white/95">
                Built by Three. Shipped as One. Design, engineering, and product
                thinking working as a single studio.
              </p>

              <a
                href="#works"
                onClick={handleAnchorClick}
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-medium text-[#111111] transition-transform hover:scale-[1.02]"
              >
                <span>Explore Selected Works</span>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#111111] text-white">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
