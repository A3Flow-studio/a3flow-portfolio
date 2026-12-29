import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../lib/motion";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

interface IntroChoreographyProps {
  onComplete: () => void;
}

const INTRO_PATHS = [
  "M 18 82 L 37 32 Q 41 22 52 22 L 84 22",
  "M 41 82 L 51 54 Q 55 45 64 45 L 84 45",
  "M 64 82 L 68 72 Q 70 67 75 67 L 84 67",
] as const;

export function IntroChoreography({ onComplete }: IntroChoreographyProps) {
  const reducedMotion = useReducedMotion();
  const shouldBypass = () =>
    reducedMotion || (typeof window !== "undefined" && window.scrollY > 40);

  const [visible, setVisible] = useState(() => !shouldBypass());
  const [skipped, setSkipped] = useState(false);

  const exitTimerRef = useRef<number | null>(null);
  const completeTimerRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const prevOverflowRef = useRef("");

  const clearTimers = () => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (completeTimerRef.current !== null) {
      window.clearTimeout(completeTimerRef.current);
      completeTimerRef.current = null;
    }
  };

  const triggerComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = prevOverflowRef.current;
    onComplete();
  };

  useEffect(() => {
    if (completedRef.current) return;
    if (shouldBypass()) {
      clearTimers();
      setVisible(false);
      triggerComplete();
      return;
    }

    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    exitTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 640);

    completeTimerRef.current = window.setTimeout(() => {
      triggerComplete();
    }, 740);

    return () => {
      clearTimers();
      document.body.style.overflow = prevOverflowRef.current;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  const handleSkip = () => {
    clearTimers();
    setSkipped(true);
    setVisible(false);
    triggerComplete();
  };

  return (
    <AnimatePresence>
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
            className="absolute bottom-7 right-[5vw] cursor-pointer border-0 bg-transparent p-1 text-xs tracking-[0.02em] text-[var(--a3-mute)] transition-colors hover:text-[var(--a3-ink)]"
          >
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
