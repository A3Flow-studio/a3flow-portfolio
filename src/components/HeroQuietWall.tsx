import { motion, type MotionValue } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "../lib/motion";
import { STUDIO_EASE } from "./MotionPrimitives";

interface HeroQuietWallProps {
  ready: boolean;
  hovered: boolean;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

const VB_W = 1440;
const VB_H = 900;

export function HeroQuietWall({
  ready,
  hovered,
  springX,
  springY,
}: HeroQuietWallProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const skylightId = `${idPrefix}-quiet-skylight`;
  const grainId = `${idPrefix}-quiet-grain`;

  const reducedMotion = useReducedMotion();
  const skylightRef = useRef<SVGRadialGradientElement>(null);

  useEffect(() => {
    const updateSkylight = (nx: number, ny: number) => {
      const el = skylightRef.current;
      if (!el) return;
      const cx = VB_W * 0.5 + nx * 36;
      const cy = VB_H * 0.36 + ny * 36;
      el.setAttribute("cx", cx.toFixed(1));
      el.setAttribute("cy", cy.toFixed(1));
    };

    updateSkylight(0, 0);
    if (reducedMotion) return;

    let latestX = 0;
    let latestY = 0;
    const unsubX = springX.on("change", (v) => {
      latestX = v;
      updateSkylight(latestX, latestY);
    });
    const unsubY = springY.on("change", (v) => {
      latestY = v;
      updateSkylight(latestX, latestY);
    });

    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY, reducedMotion]);

  return (
    <>
      {/* 100% Pure Unornamented Quiet Plaster Wall with Overhead Skylight Wash */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={
          reducedMotion
            ? { duration: 0.2 }
            : { duration: 0.9, delay: ready ? 0 : 0.1, ease: STUDIO_EASE }
        }
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="size-full"
        >
          <defs>
            <radialGradient
              ref={skylightRef}
              id={skylightId}
              gradientUnits="userSpaceOnUse"
              cx={VB_W * 0.5}
              cy={VB_H * 0.36}
              r="760"
            >
              <stop offset="0%" stopColor="var(--a3-quiet-glow)" stopOpacity="1" />
              <stop offset="62%" stopColor="var(--a3-quiet-glow)" stopOpacity="0" />
              <stop offset="100%" stopColor="var(--a3-quiet-edge)" stopOpacity="1" />
            </radialGradient>

            <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.92"
                numOctaves="3"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix type="saturate" values="0" in="noise" result="mono" />
            </filter>
          </defs>

          <rect x="0" y="0" width={VB_W} height={VB_H} fill={`url(#${skylightId})`} />

          {/* Imperceptibly subtle mineral plaster texture */}
          <rect
            x="0"
            y="0"
            width={VB_W}
            height={VB_H}
            filter={`url(#${grainId})`}
            opacity="0.022"
            style={{ mixBlendMode: "multiply" }}
          />
        </svg>
      </motion.div>

      {/* Quiet Editorial Flanking Reveal on Arch Window Hover (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden items-center px-[5vw] md:grid md:grid-cols-[1fr_minmax(15rem,23vw)_1fr]"
      >
        <div className="justify-self-end overflow-hidden pr-[clamp(1.5rem,4vw,4.5rem)]">
          <motion.span
            initial={false}
            animate={
              reducedMotion
                ? { opacity: hovered ? 1 : 0, y: "0%" }
                : { opacity: hovered ? 1 : 0, y: hovered ? "0%" : "105%" }
            }
            transition={
              reducedMotion
                ? { duration: 0.2 }
                : {
                    duration: hovered ? 0.62 : 0.36,
                    ease: STUDIO_EASE,
                  }
            }
            style={{
              color: "var(--a3-quiet-type)",
              textShadow: "var(--a3-quiet-type-shadow)",
            }}
            className="block select-none font-display text-[clamp(2rem,4vw,3.75rem)] font-light leading-none tracking-[-0.03em]"
          >
            Ideas
          </motion.span>
        </div>

        <div />

        <div className="justify-self-start overflow-hidden pl-[clamp(1.5rem,4vw,4.5rem)]">
          <motion.span
            initial={false}
            animate={
              reducedMotion
                ? { opacity: hovered ? 1 : 0, y: "0%" }
                : { opacity: hovered ? 1 : 0, y: hovered ? "0%" : "105%" }
            }
            transition={
              reducedMotion
                ? { duration: 0.2 }
                : {
                    duration: hovered ? 0.62 : 0.36,
                    delay: hovered ? 0.06 : 0,
                    ease: STUDIO_EASE,
                  }
            }
            style={{
              color: "var(--a3-quiet-type)",
              textShadow: "var(--a3-quiet-type-shadow)",
            }}
            className="block select-none font-display text-[clamp(2rem,4vw,3.75rem)] font-light leading-none tracking-[-0.03em]"
          >
            Motion.
          </motion.span>
        </div>
      </div>
    </>
  );
}
