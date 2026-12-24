import { type MouseEvent, type RefObject, useEffect, useRef, useState } from "react";

export const clamp = (value: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, value));

export const damp = (
  current: number,
  target: number,
  lambda: number,
  dt: number,
): number => current + (target - current) * (1 - Math.exp(-lambda * dt));

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export const useReducedMotion = (): boolean =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

export function useIntersectionRaf(
  ref: RefObject<HTMLElement | null>,
  onFrame: (elapsedSeconds: number, dt: number) => void,
  enabled = true,
): void {
  const callbackRef = useRef(onFrame);

  useEffect(() => {
    callbackRef.current = onFrame;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;

    let rafId = 0;
    let lastTime = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      callbackRef.current(now / 1000, dt);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(rafId);
        if (entry.isIntersecting) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "15% 0px" },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [ref, enabled]);
}

export function handleAnchorClick(event: MouseEvent<HTMLAnchorElement>): void {
  const href = event.currentTarget.getAttribute("href");
  if (!href || !href.startsWith("#") || href.length < 2) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;

  event.preventDefault();
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  history.replaceState(null, "", href);
}
