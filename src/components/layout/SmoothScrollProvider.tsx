import Lenis from "lenis";
import {
  createContext,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { useReducedMotion } from "../../lib/motion";

interface SmoothScrollContextValue {
  scrollToHash: (hash: string) => void;
  scrollToY: (top: number) => void;
  scrollToTopImmediate: () => void;
  handleAnchor: (event: MouseEvent<HTMLAnchorElement>) => void;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(
  null
);

function focusAnchorTarget(target: HTMLElement) {
  if (!target.hasAttribute("tabindex") && target.tabIndex < 0) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.1,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToHash = useCallback(
    (hash: string) => {
      if (!hash.startsWith("#") || hash.length < 2) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: 0, force: true });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
      focusAnchorTarget(target);
      history.replaceState(null, "", hash);
    },
    [reducedMotion]
  );

  const scrollToY = useCallback(
    (top: number) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(top, { force: true });
      } else {
        window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion]
  );

  const scrollToTopImmediate = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleAnchor = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      const href = event.currentTarget.getAttribute("href");
      if (!href || !href.startsWith("#") || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      scrollToHash(href);
    },
    [scrollToHash]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        scrollToHash,
        scrollToY,
        scrollToTopImmediate,
        handleAnchor,
        stop,
        start,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (ctx) return ctx;

  return {
    scrollToHash: (hash: string) => {
      if (!hash.startsWith("#") || hash.length < 2) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth" });
      focusAnchorTarget(target);
      history.replaceState(null, "", hash);
    },
    scrollToY: (top: number) => {
      window.scrollTo({ top, behavior: "smooth" });
    },
    scrollToTopImmediate: () => {
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    handleAnchor: (event: MouseEvent<HTMLAnchorElement>) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      const href = event.currentTarget.getAttribute("href");
      if (!href || !href.startsWith("#") || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      focusAnchorTarget(target);
      history.replaceState(null, "", href);
    },
    stop: () => {},
    start: () => {},
  };
}
