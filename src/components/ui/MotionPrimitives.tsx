import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { type ReactNode, useRef } from "react";
import { useMediaQuery, useReducedMotion } from "../../lib/motion";

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/* MaskedLineReveal: Clip-masked vertical line entrance                       */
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
          shouldShow ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0.01 }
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
/* HairlineDraw: Scroll-triggered horizontal divider                          */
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
/* MagneticButton: Subtle spring-driven pointer pull for primary CTAs         */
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
