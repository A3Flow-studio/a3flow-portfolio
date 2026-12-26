import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BRAND, HERO_DECK_CARDS } from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { STUDIO_EASE } from "./MotionPrimitives";

interface IntroChoreographyProps {
  onComplete: () => void;
}

const INTRO_PATHS = [
  { d: "M 18 82 L 37 32 Q 41 22 52 22 L 84 22", len: 108 },
  { d: "M 41 82 L 51 54 Q 55 45 64 45 L 84 45", len: 69 },
  { d: "M 64 82 L 68 72 Q 70 67 75 67 L 84 67", len: 30 },
] as const;

const FEATURE_PLATE = HERO_DECK_CARDS[0];

export function IntroChoreography({ onComplete }: IntroChoreographyProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const exitTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1450);

    return () => {
      window.clearTimeout(exitTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [reducedMotion, onComplete]);

  const handleSkip = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
        onComplete();
      }}
    >
      {visible ? (
        <motion.div
          key="a3flow-intro"
          role="dialog"
          aria-label="A3Flow opening animation"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[95] flex flex-col items-center justify-between bg-[var(--a3-bg)] px-[5vw] py-7 text-[var(--a3-ink)]"
        >
          {/* Quiet Top Bar */}
          <div className="flex w-full items-center justify-between text-xs text-[var(--a3-mute)]">
            <span className="font-display text-sm font-semibold text-[var(--a3-ink)]">
              {BRAND.name}
            </span>
            <span>{BRAND.category}</span>
          </div>

          {/* Center Flanking Stage: "Ideas in" [Steady Plate + 3-Stroke SVG Draw] "Motion." */}
          <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10 lg:gap-14">
            <motion.span
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: STUDIO_EASE }}
              className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-medium tracking-[-0.03em]"
            >
              Ideas in
            </motion.span>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: STUDIO_EASE }}
              className="relative aspect-[3/4.05] w-[clamp(8.5rem,14.5vw,11.75rem)] overflow-hidden rounded-t-full rounded-b-[12px] border border-[var(--a3-line-strong)] bg-[var(--a3-surface)] shadow-[0_24px_50px_-22px_rgba(0,0,0,0.28)]"
            >
              <motion.img
                src={FEATURE_PLATE.image}
                alt=""
                aria-hidden="true"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: STUDIO_EASE }}
                className="absolute inset-0 size-full object-cover"
              />
              {/* Consistent calm scrim so the white 3-stroke A3Flow SVG reads clearly */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/30"
              />
              <div className="absolute inset-0 flex items-center justify-center p-7 text-white">
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  aria-hidden="true"
                  className="size-full drop-shadow-sm"
                >
                  {INTRO_PATHS.map((stroke, idx) => (
                    <motion.path
                      key={stroke.d}
                      d={stroke.d}
                      stroke="currentColor"
                      strokeWidth={9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={`${stroke.len} 400`}
                      initial={{ strokeDashoffset: stroke.len, opacity: 0 }}
                      animate={{ strokeDashoffset: 0, opacity: 1 }}
                      transition={{
                        strokeDashoffset: {
                          duration: 0.72,
                          delay: 0.12 + idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: {
                          duration: 0.12,
                          delay: 0.12 + idx * 0.08,
                          ease: "easeOut",
                        },
                      }}
                    />
                  ))}
                </svg>
              </div>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: STUDIO_EASE }}
              className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-light tracking-[-0.03em] text-[var(--a3-mute)]"
            >
              Motion.
            </motion.span>
          </div>

          {/* Bottom Bar: Statement + Skip */}
          <div className="flex w-full items-center justify-between gap-4 text-xs text-[var(--a3-mute)]">
            <span>{BRAND.statement}</span>
            <button
              type="button"
              onClick={handleSkip}
              className="cursor-pointer rounded-full border border-[var(--a3-line-strong)] bg-transparent px-4 py-1.5 text-xs font-medium text-[var(--a3-ink)] transition-colors hover:border-[var(--a3-ink)]"
            >
              Skip
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
