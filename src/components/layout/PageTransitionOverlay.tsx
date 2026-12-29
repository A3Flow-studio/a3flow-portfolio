import { motion } from "motion/react";
import type { ResolvedRoute } from "../../lib/routes";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

export type TransitionPhase = "idle" | "entering" | "swapping" | "exiting";

export interface TransitionMeta {
  accentClass: string;
}

export const APERTURE_TIMINGS = {
  coverMs: 170,
  swapHoldMs: 40,
  revealMs: 310,
} as const;

export function getTransitionMeta(route: ResolvedRoute): TransitionMeta {
  switch (route.kind) {
    case "home":
      return { accentClass: "bg-[var(--a3-lime)]" };
    case "works":
      return { accentClass: "bg-[var(--a3-cobalt)]" };
    case "work-detail":
      return { accentClass: "bg-[var(--a3-cobalt)]" };
    case "services":
      return { accentClass: "bg-[var(--a3-cobalt)]" };
    case "service-detail":
      if (route.service.pillarId === "systems-ai") {
        return { accentClass: "bg-[var(--a3-vermilion)]" };
      }
      if (route.service.pillarId === "interactive-tech") {
        return { accentClass: "bg-[var(--a3-lime)]" };
      }
      return { accentClass: "bg-[var(--a3-cobalt)]" };
    case "about":
      return { accentClass: "bg-[var(--a3-vermilion)]" };
  }
}

interface PageTransitionOverlayProps {
  phase: TransitionPhase;
  accentClass: string;
  runId: number;
}

export function PageTransitionOverlay({
  phase,
  accentClass,
  runId,
}: PageTransitionOverlayProps) {
  if (phase === "idle") return null;

  const isCovering = phase === "entering" || phase === "swapping";

  return (
    <>
      <motion.div
        key={`aperture-frame-${runId}`}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isCovering ? 0.55 : 0 }}
        transition={{
          duration: isCovering ? 0.17 : 0.31,
          ease: STUDIO_EASE,
        }}
        className="pointer-events-none fixed inset-0 z-[84] border-x border-[var(--a3-line)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[85] h-[1.5px] overflow-hidden bg-[var(--a3-line)]"
      >
        <motion.div
          key={`aperture-beam-${runId}`}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={
            isCovering
              ? { scaleX: 0.65, opacity: 1 }
              : { scaleX: 1, opacity: 0 }
          }
          transition={{
            duration: isCovering ? 0.17 : 0.31,
            ease: STUDIO_EASE,
          }}
          className={`h-full w-full origin-left ${accentClass}`}
        />
      </div>
    </>
  );
}
