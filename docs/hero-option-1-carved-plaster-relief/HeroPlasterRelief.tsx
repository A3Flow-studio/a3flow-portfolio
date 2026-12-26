import {
  motion,
  type MotionValue,
  useTransform,
} from "motion/react";
import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "../lib/motion";
import { STUDIO_EASE } from "./MotionPrimitives";

interface HeroPlasterReliefProps {
  ready: boolean;
  hovered: boolean;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}

interface ReliefChannel {
  id: string;
  topD: string;
  botD: string;
  fillD: string;
}

const VB_W = 1440;
const VB_H = 900;

/* Three sweeping S-curve bas-relief channels echoing sketch_02_arch_portal.png */
const RELIEF_CHANNELS: ReliefChannel[] = [
  {
    id: "channel-1",
    topD: "M -40 640 C 260 545, 480 432, 720 422 C 960 412, 1180 350, 1480 205",
    botD: "M -40 688 C 260 591, 480 472, 720 458 C 960 444, 1180 388, 1480 250",
    fillD:
      "M -40 640 C 260 545, 480 432, 720 422 C 960 412, 1180 350, 1480 205 L 1480 250 C 1180 388, 960 444, 720 458 C 480 472, 260 591, -40 688 Z",
  },
  {
    id: "channel-2",
    topD: "M -40 704 C 270 606, 485 486, 720 472 C 955 458, 1190 402, 1480 270",
    botD: "M -40 756 C 270 654, 485 524, 720 508 C 955 492, 1190 444, 1480 322",
    fillD:
      "M -40 704 C 270 606, 485 486, 720 472 C 955 458, 1190 402, 1480 270 L 1480 322 C 1190 444, 955 492, 720 508 C 485 524, 270 654, -40 756 Z",
  },
  {
    id: "channel-3",
    topD: "M -40 772 C 280 668, 490 538, 720 522 C 950 506, 1200 462, 1480 344",
    botD: "M -40 830 C 280 722, 490 580, 720 562 C 950 544, 1200 510, 1480 404",
    fillD:
      "M -40 772 C 280 668, 490 538, 720 522 C 950 506, 1200 462, 1480 344 L 1480 404 C 1200 510, 950 544, 720 562 C 490 580, 280 722, -40 830 Z",
  },
];

export function HeroPlasterRelief({
  ready,
  hovered,
  springX,
  springY,
}: HeroPlasterReliefProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const channelGradId = `${idPrefix}-channel-grad`;
  const sheenGradId = `${idPrefix}-sheen-grad`;
  const softBlurId = `${idPrefix}-soft-blur`;
  const crispBlurId = `${idPrefix}-crisp-blur`;
  const edgeMaskGradId = `${idPrefix}-edge-mask-grad`;
  const edgeMaskId = `${idPrefix}-edge-mask`;

  const reducedMotion = useReducedMotion();
  const sheenRef = useRef<SVGRadialGradientElement>(null);

  const parallaxX = useTransform(springX, [-1, 1], [10, -10]);
  const parallaxY = useTransform(springY, [-1, 1], [6, -6]);

  useEffect(() => {
    const updateSheen = (nx: number, ny: number) => {
      const el = sheenRef.current;
      if (!el) return;
      const cx = (nx * 0.5 + 0.5) * VB_W;
      const cy = (ny * 0.5 + 0.5) * VB_H;
      el.setAttribute("cx", cx.toFixed(1));
      el.setAttribute("cy", cy.toFixed(1));
    };

    updateSheen(0, 0);
    if (reducedMotion) return;

    let latestX = 0;
    let latestY = 0;
    const unsubX = springX.on("change", (v) => {
      latestX = v;
      updateSheen(latestX, latestY);
    });
    const unsubY = springY.on("change", (v) => {
      latestY = v;
      updateSheen(latestX, latestY);
    });

    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY, reducedMotion]);

  return (
    <>
      {/* Full-bleed Carved Limewash Bas-Relief Channels */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? (hovered ? 0.72 : 1) : 0 }}
        transition={
          reducedMotion
            ? { duration: 0.2 }
            : { duration: hovered ? 0.5 : 1.0, delay: ready ? 0 : 0.12, ease: STUDIO_EASE }
        }
        style={reducedMotion ? undefined : { x: parallaxX, y: parallaxY }}
        className="pointer-events-none absolute -inset-4 z-10 overflow-hidden will-change-transform"
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="size-full"
        >
          <defs>
            {/* Soft vertical shade inside each recessed plaster flute */}
            <linearGradient id={channelGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--a3-relief-fill-top)" />
              <stop offset="58%" stopColor="var(--a3-relief-fill-bot)" />
              <stop offset="100%" stopColor="var(--a3-relief-fill-bot)" stopOpacity="0.18" />
            </linearGradient>

            {/* Cursor-grazing daylight specular highlight gliding across lower ridges */}
            <radialGradient
              ref={sheenRef}
              id={sheenGradId}
              gradientUnits="userSpaceOnUse"
              cx={VB_W * 0.5}
              cy={VB_H * 0.5}
              r="420"
            >
              <stop offset="0%" stopColor="var(--a3-relief-sheen)" stopOpacity="0.95" />
              <stop offset="48%" stopColor="var(--a3-relief-sheen)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--a3-relief-sheen)" stopOpacity="0" />
            </radialGradient>

            {/* Soft falloff for concave upper shadow creases */}
            <filter id={softBlurId} x="-5%" y="-20%" width="110%" height="140%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>

            {/* Crisper specular falloff for sunlit lower plaster ridges */}
            <filter id={crispBlurId} x="-5%" y="-20%" width="110%" height="140%">
              <feGaussianBlur stdDeviation="1.1" />
            </filter>

            {/* Horizontal edge fade so carved flutes emerge seamlessly from wall */}
            <linearGradient id={edgeMaskGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="10%" stopColor="white" stopOpacity="0.95" />
              <stop offset="90%" stopColor="white" stopOpacity="0.95" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>

            <mask id={edgeMaskId}>
              <rect x="0" y="0" width={VB_W} height={VB_H} fill={`url(#${edgeMaskGradId})`} />
            </mask>
          </defs>

          <g mask={`url(#${edgeMaskId})`}>
            {/* 1. Softly recessed plaster channel bodies */}
            {RELIEF_CHANNELS.map((ch) => (
              <path key={`${ch.id}-fill`} d={ch.fillD} fill={`url(#${channelGradId})`} />
            ))}

            {/* 2. Soft concave upper shadow edges (zero hard outlines) */}
            {RELIEF_CHANNELS.map((ch) => (
              <path
                key={`${ch.id}-crease`}
                d={ch.topD}
                stroke="var(--a3-relief-crease)"
                strokeWidth="3.2"
                fill="none"
                filter={`url(#${softBlurId})`}
              />
            ))}

            {/* 3. Sunlit lower ridge catch-lights */}
            {RELIEF_CHANNELS.map((ch) => (
              <path
                key={`${ch.id}-light`}
                d={ch.botD}
                stroke="var(--a3-relief-light)"
                strokeWidth="2.4"
                fill="none"
                filter={`url(#${crispBlurId})`}
              />
            ))}

            {/* 4. Cursor-driven grazing daylight sheen across the ridges */}
            {!reducedMotion &&
              RELIEF_CHANNELS.map((ch) => (
                <path
                  key={`${ch.id}-sheen`}
                  d={ch.botD}
                  stroke={`url(#${sheenGradId})`}
                  strokeWidth="3.6"
                  fill="none"
                  filter={`url(#${crispBlurId})`}
                />
              ))}
          </g>
        </svg>
      </motion.div>

      {/* Quiet Embossed / Editorial Flanking Reveal on Arch Window Hover (Desktop) */}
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
              color: "var(--a3-relief-type)",
              textShadow: "var(--a3-relief-type-shadow)",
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
              color: "var(--a3-relief-type)",
              textShadow: "var(--a3-relief-type-shadow)",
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
