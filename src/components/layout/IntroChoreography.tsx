import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../lib/motion";
import { STUDIO_EASE } from "../ui/MotionPrimitives";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface IntroChoreographyProps {
  criticalImages?: readonly string[];
  onRevealStart: () => void;
  onComplete: () => void;
}

const INTRO_PATHS = [
  "M 18 82 L 37 32 Q 41 22 52 22 L 84 22",
  "M 41 82 L 51 54 Q 55 45 64 45 L 84 45",
  "M 64 82 L 68 72 Q 70 67 75 67 L 84 67",
] as const;

const MIN_INTRO_MS = 640;
const MAX_WAIT_MS = 3500;
const EMPTY_IMAGES: readonly string[] = [];

function preloadAndDecodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const img = new Image();
    img.decoding = "sync";

    const decodeAndFinish = () => {
      if (typeof img.decode === "function") {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };

    img.onload = decodeAndFinish;
    img.onerror = finish;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      decodeAndFinish();
    }
  });
}

function waitForFonts(): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) {
    return Promise.resolve();
  }
  return document.fonts.ready.then(
    () => undefined,
    () => undefined
  );
}

export function IntroChoreography({
  criticalImages = EMPTY_IMAGES,
  onRevealStart,
  onComplete,
}: IntroChoreographyProps) {
  const reducedMotion = useReducedMotion();
  const { stop, start } = useSmoothScroll();
  const shouldBypass = () =>
    reducedMotion || (typeof window !== "undefined" && window.scrollY > 40);

  const [visible, setVisible] = useState(() => !shouldBypass());
  const [skipped, setSkipped] = useState(false);

  const minTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const revealStartedRef = useRef(false);
  const exitingRef = useRef(false);
  const completedRef = useRef(false);
  const scrollLockedRef = useRef(false);
  const prevOverflowRef = useRef("");

  const clearTimers = useCallback(() => {
    if (minTimerRef.current !== null) {
      window.clearTimeout(minTimerRef.current);
      minTimerRef.current = null;
    }
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const releaseScrollLock = useCallback(() => {
    if (!scrollLockedRef.current) return;
    scrollLockedRef.current = false;
    document.body.style.overflow = prevOverflowRef.current;
    start();
  }, [start]);

  const startExit = useCallback(
    (isSkipped: boolean) => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      clearTimers();
      releaseScrollLock();
      if (isSkipped) {
        setSkipped(true);
      }
      if (!revealStartedRef.current) {
        revealStartedRef.current = true;
        onRevealStart();
      }
      setVisible(false);
    },
    [clearTimers, onRevealStart, releaseScrollLock]
  );

  const triggerComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    releaseScrollLock();
    if (!revealStartedRef.current) {
      revealStartedRef.current = true;
      onRevealStart();
    }
    onComplete();
  }, [onComplete, onRevealStart, releaseScrollLock]);

  useEffect(() => {
    if (completedRef.current || exitingRef.current) return;

    if (shouldBypass()) {
      clearTimers();
      setVisible(false);
      triggerComplete();
      return;
    }

    let cancelled = false;
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    scrollLockedRef.current = true;
    stop();

    const minDelayPromise = new Promise<void>((resolve) => {
      minTimerRef.current = window.setTimeout(() => {
        minTimerRef.current = null;
        resolve();
      }, MIN_INTRO_MS);
    });

    const safetyTimeoutPromise = new Promise<void>((resolve) => {
      safetyTimerRef.current = window.setTimeout(() => {
        safetyTimerRef.current = null;
        resolve();
      }, MAX_WAIT_MS);
    });

    const assetsReadyPromise = Promise.all([
      waitForFonts(),
      ...criticalImages.map(preloadAndDecodeImage),
    ]);

    void Promise.all([
      minDelayPromise,
      Promise.race([assetsReadyPromise, safetyTimeoutPromise]),
    ]).then(() => {
      if (!cancelled) {
        startExit(false);
      }
    });

    return () => {
      cancelled = true;
      clearTimers();
      releaseScrollLock();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, criticalImages]);

  const handleSkip = () => {
    startExit(true);
  };

  return (
    <AnimatePresence onExitComplete={triggerComplete}>
      {visible ? (
        <motion.div
          key="a3flow-intro-aperture"
          role="dialog"
          aria-label="A3Flow opening animation"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: "none",
            transition: {
              duration: skipped ? 0.16 : 0.42,
              ease: STUDIO_EASE,
            },
          }}
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[var(--a3-bg)] px-[5vw] text-[var(--a3-ink)]"
        >
          <div className="flex flex-col items-center gap-5 pb-[6vh] md:flex-row md:gap-9 lg:gap-12">
            <motion.span
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{
                opacity: 0,
                x: -24,
                transition: {
                  duration: skipped ? 0.14 : 0.34,
                  ease: STUDIO_EASE,
                },
              }}
              transition={{ duration: 0.48, delay: 0.04, ease: STUDIO_EASE }}
              className="select-none font-display text-[clamp(1.75rem,3.6vw,3.15rem)] font-medium tracking-[-0.03em] text-[var(--a3-ink)]"
            >
              Ideas in
            </motion.span>

            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.92,
                transition: {
                  duration: skipped ? 0.14 : 0.28,
                  ease: STUDIO_EASE,
                },
              }}
              transition={{ duration: 0.52, ease: STUDIO_EASE }}
              className="flex items-center justify-center"
            >
              <svg
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
                className="size-14 text-[var(--a3-ink)] sm:size-16"
              >
                {INTRO_PATHS.map((d, idx) => (
                  <motion.path
                    key={d}
                    d={d}
                    stroke="currentColor"
                    strokeWidth={9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      pathLength: {
                        duration: 0.5,
                        delay: 0.04 + idx * 0.065,
                        ease: STUDIO_EASE,
                      },
                      opacity: {
                        duration: 0.1,
                        delay: 0.04 + idx * 0.065,
                        ease: "easeOut",
                      },
                    }}
                  />
                ))}
              </svg>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{
                opacity: 0,
                x: 24,
                transition: {
                  duration: skipped ? 0.14 : 0.34,
                  ease: STUDIO_EASE,
                },
              }}
              transition={{ duration: 0.48, delay: 0.1, ease: STUDIO_EASE }}
              className="select-none font-display text-[clamp(1.75rem,3.6vw,3.15rem)] font-light tracking-[-0.03em] text-[var(--a3-mute)]"
            >
              Motion.
            </motion.span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-5 right-[5vw] inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-0 bg-transparent px-2 text-xs tracking-[0.02em] text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
          >
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
