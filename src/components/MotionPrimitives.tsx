import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useMediaQuery, useReducedMotion } from "../lib/motion";

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/* MaskedLineReveal — Clip-masked vertical line entrance                      */
/* -------------------------------------------------------------------------- */
interface MaskedLineRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** When defined, plays immediately based on `active` instead of scroll viewport. */
  active?: boolean;
}

export function MaskedLineReveal({
  children,
  delay = 0,
  className = "",
  active,
}: MaskedLineRevealProps) {
  const outerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(outerRef, { once: true, amount: "some" });
  const shouldShow = active !== undefined ? active : inView;

  return (
    <span ref={outerRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%", opacity: 0.01 }}
        animate={
          shouldShow
            ? { y: "0%", opacity: 1 }
            : { y: "105%", opacity: 0.01 }
        }
        transition={{
          duration: 0.78,
          delay,
          ease: STUDIO_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* HairlineDraw — Scroll-triggered horizontal divider                         */
/* -------------------------------------------------------------------------- */
interface HairlineDrawProps {
  className?: string;
  delay?: number;
}

export function HairlineDraw({
  className = "bg-[var(--a3-line)]",
  delay = 0,
}: HairlineDrawProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, delay, ease: STUDIO_EASE }}
      className={`h-px w-full origin-left ${className}`}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* CurtainMedia — Clip-path + scale settle reveal for studio photography      */
/* -------------------------------------------------------------------------- */
interface CurtainMediaProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function CurtainMedia({
  children,
  className = "",
  delay = 0,
}: CurtainMediaProps) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.04 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.92,
        delay,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* MagneticButton — Subtle spring-driven pointer pull for primary CTAs        */
/* -------------------------------------------------------------------------- */
interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = "inline-flex",
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery("(pointer: fine)");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.35 });

  const enabled = isFinePointer && !reducedMotion;

  return (
    <motion.div
      ref={ref}
      style={enabled ? { x: springX, y: springY } : undefined}
      onPointerMove={(event) => {
        if (!enabled || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        x.set(dx * strength);
        y.set(dy * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* StudioCursor — Desktop-only contextual floating pill reading data-cursor   */
/* -------------------------------------------------------------------------- */
export function StudioCursor() {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const reducedMotion = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [displayLabel, setDisplayLabel] = useState<string>("");

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.3 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.3 });

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      const target = event.target as HTMLElement | null;
      const cursorHost = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = cursorHost?.getAttribute("data-cursor") ?? null;
      if (nextLabel) {
        setDisplayLabel((prev) => (prev === nextLabel ? prev : nextLabel));
      }
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => setLabel(null);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [isFinePointer, reducedMotion, mouseX, mouseY]);

  if (!isFinePointer || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      initial={false}
      animate={{
        opacity: label ? 1 : 0,
        scale: label ? 1 : 0.72,
      }}
      transition={{ duration: 0.2, ease: STUDIO_EASE }}
      className="pointer-events-none fixed left-0 top-0 z-[85] -translate-x-1/2 -translate-y-1/2 select-none"
    >
      <div className="whitespace-nowrap rounded-full bg-[var(--a3-ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--a3-on-ink)] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]">
        {displayLabel}
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollConvergenceSpine — Subtle right-edge 3-stroke scroll indicator       */
/* -------------------------------------------------------------------------- */
export function ScrollConvergenceSpine({ ready = true }: { ready?: boolean }) {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const designScale = useTransform(smoothProgress, [0, 0.38], [0.12, 1]);
  const techScale = useTransform(smoothProgress, [0.22, 0.72], [0.08, 1]);
  const productScale = useTransform(smoothProgress, [0.5, 1], [0.08, 1]);

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 0.5, ease: STUDIO_EASE }}
      className="pointer-events-none fixed right-[2vw] top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex"
    >
      <div className="flex items-stretch gap-1.5">
        <span className="relative h-24 w-[2px] overflow-hidden rounded-full bg-[var(--a3-line-strong)]/45">
          <motion.span
            style={{ scaleY: designScale }}
            className="block size-full origin-top rounded-full bg-[var(--a3-ink)]"
          />
        </span>
        <span className="relative h-20 w-[2px] self-center overflow-hidden rounded-full bg-[var(--a3-line-strong)]/45">
          <motion.span
            style={{ scaleY: techScale }}
            className="block size-full origin-top rounded-full bg-[var(--a3-ink)]"
          />
        </span>
        <span className="relative h-16 w-[2px] self-end overflow-hidden rounded-full bg-[var(--a3-line-strong)]/45">
          <motion.span
            style={{ scaleY: productScale }}
            className="block size-full origin-top rounded-full bg-[var(--a3-ink)]"
          />
        </span>
      </div>
    </motion.div>
  );
}
