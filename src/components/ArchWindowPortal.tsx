import { AnimatePresence, motion, type MotionValue } from "motion/react";
import { useEffect, useId, useRef } from "react";
import type { HeroDeckCard } from "../data/a3flowContent";
import { useReducedMotion } from "../lib/motion";
import { STUDIO_EASE } from "./MotionPrimitives";

interface ArchWindowPortalProps {
  activeCard: HeroDeckCard;
  total: number;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  onHoverChange: (hovered: boolean) => void;
  onCycle: (direction?: number) => void;
}

/* Tall graceful Roman arch proportions matching the limewash plaster reference */
const VB_W = 300;
const VB_H = 430;

/* Outer wall cutout — completely flush with the room wall (zero strokes, zero shadow) */
const OUTER_X1 = 10;
const OUTER_X2 = 290;
const OUTER_SPRING_Y = 152;
const OUTER_R = 140;
const OUTER_BOT = 418;

/* Recessed inner opening — shifts subtly in 1-point perspective */
const BASE_IN_X1 = 27;
const BASE_IN_X2 = 273;
const BASE_IN_SPRING_Y = 160;
const BASE_IN_R = 123;
const BASE_IN_BOT = 398;

function archPath(x1: number, x2: number, springY: number, r: number, bot: number): string {
  return `M ${x1} ${bot} L ${x1} ${springY} A ${r} ${r} 0 0 1 ${x2} ${springY} L ${x2} ${bot} Z`;
}

function buildPlasterReveal(dx: number, dy: number) {
  const ix1 = BASE_IN_X1 + dx;
  const ix2 = BASE_IN_X2 + dx;
  const iyS = BASE_IN_SPRING_Y + dy;
  const iyB = BASE_IN_BOT + dy;

  const outer = archPath(OUTER_X1, OUTER_X2, OUTER_SPRING_Y, OUTER_R, OUTER_BOT);
  const inner = archPath(ix1, ix2, iyS, BASE_IN_R, iyB);

  /* Continuous evenodd plaster ring — zero seams between jambs and curved vault */
  const revealRing = `${outer} ${inner}`;

  /* Bright upward-facing sunlit trapezoidal sill creating natural tonal miter corners */
  const sill = `M ${OUTER_X1} ${OUTER_BOT} L ${ix1} ${iyB} L ${ix2} ${iyB} L ${OUTER_X2} ${OUTER_BOT} Z`;

  /* Subtle exterior daylight parallax (stronger opposite shift = looking through wall depth) */
  const imgX = -dx * 2.2;
  const imgY = -dy * 1.9;

  return { outer, inner, revealRing, sill, imgX, imgY };
}

export interface ArchPortalWallSvgProps {
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  reducedMotion?: boolean;
}

/**
 * Full-screen carved limewash plaster wall apron with the outer Roman arch
 * punched out (`fillRule="evenodd"`), designed to scale outward via GPU
 * transform during the Hero scroll-driven portal zoom while keeping the
 * underlying exterior photographs razor-sharp at native resolution.
 */
export function ArchPortalWallSvg({
  springX,
  springY,
  reducedMotion = false,
}: ArchPortalWallSvgProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const clipRingId = `${idPrefix}-wall-ring-clip`;
  const noiseId = `${idPrefix}-wall-limewash`;
  const skylightId = `${idPrefix}-wall-skylight`;

  const ringClipRef = useRef<SVGPathElement>(null);
  const ringBaseRef = useRef<SVGPathElement>(null);
  const ringSideRef = useRef<SVGPathElement>(null);
  const ringVaultRef = useRef<SVGPathElement>(null);
  const sillRef = useRef<SVGPathElement>(null);
  const innerLipRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const apply = (nx: number, ny: number) => {
      const dx = reducedMotion ? 0 : -nx * 7.5;
      const dy = reducedMotion ? 0 : -ny * 5.2;
      const g = buildPlasterReveal(dx, dy);

      ringClipRef.current?.setAttribute("d", g.revealRing);
      ringBaseRef.current?.setAttribute("d", g.revealRing);
      ringSideRef.current?.setAttribute("d", g.revealRing);
      ringVaultRef.current?.setAttribute("d", g.revealRing);
      sillRef.current?.setAttribute("d", g.sill);
      innerLipRef.current?.setAttribute("d", g.inner);
    };

    apply(0, 0);
    if (reducedMotion) return;

    let latestX = 0;
    let latestY = 0;
    const unsubX = springX.on("change", (v) => {
      latestX = v;
      apply(latestX, latestY);
    });
    const unsubY = springY.on("change", (v) => {
      latestY = v;
      apply(latestX, latestY);
    });

    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY, reducedMotion]);

  const initial = buildPlasterReveal(0, 0);
  const wallPath = `M -3600 -2400 H 3900 V 2830 H -3600 Z ${initial.outer}`;

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      fill="none"
      aria-hidden="true"
      className="pointer-events-none size-full overflow-visible"
    >
      <defs>
        {/* Soft overhead Option 3 skylight wash painted onto the plaster wall apron */}
        <radialGradient
          id={skylightId}
          gradientUnits="userSpaceOnUse"
          cx="150"
          cy="115"
          r="460"
        >
          <stop offset="0%" stopColor="var(--a3-quiet-glow)" stopOpacity="1" />
          <stop offset="58%" stopColor="var(--a3-quiet-glow)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--a3-quiet-edge)" stopOpacity="1" />
        </radialGradient>

        {/* Left-to-right ambient plaster shading across the continuous reveal */}
        <linearGradient id={`${idPrefix}-wall-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--a3-plaster-left)" />
          <stop offset="48%" stopColor="var(--a3-plaster-vault)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--a3-plaster-right)" />
        </linearGradient>

        {/* Deeper shaded curved vault underside receding smoothly into opening */}
        <linearGradient id={`${idPrefix}-wall-vault`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--a3-plaster-vault)" stopOpacity="0.92" />
          <stop offset="38%" stopColor="var(--a3-plaster-vault)" stopOpacity="0.42" />
          <stop offset="100%" stopColor="var(--a3-plaster-vault)" stopOpacity="0" />
        </linearGradient>

        {/* Sunlit upward-facing trapezoidal sill (brighter than front wall) */}
        <linearGradient id={`${idPrefix}-wall-sill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--a3-plaster-sill-back)" />
          <stop offset="100%" stopColor="var(--a3-plaster-sill-front)" />
        </linearGradient>

        {/* Whisper-fine mineral limewash plaster grain clipped strictly to arch reveal */}
        <filter id={noiseId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.95"
            numOctaves="3"
            stitchTiles="stitch"
            result="grain"
          />
          <feColorMatrix
            type="saturate"
            values="0"
            in="grain"
            result="monoGrain"
          />
        </filter>

        <clipPath id={clipRingId}>
          <path ref={ringClipRef} d={initial.revealRing} clipRule="evenodd" />
        </clipPath>
      </defs>

      {/* Full-viewport quiet plaster wall apron with outer arch cutout */}
      <path d={wallPath} fill="var(--a3-bg)" fillRule="evenodd" />
      <path d={wallPath} fill={`url(#${skylightId})`} fillRule="evenodd" />

      {/* Continuous seamless carved limewash plaster ring */}
      <path
        ref={ringBaseRef}
        d={initial.revealRing}
        fill="var(--a3-plaster-left)"
        fillRule="evenodd"
      />
      <path
        ref={ringSideRef}
        d={initial.revealRing}
        fill={`url(#${idPrefix}-wall-side)`}
        fillRule="evenodd"
      />
      <path
        ref={ringVaultRef}
        d={initial.revealRing}
        fill={`url(#${idPrefix}-wall-vault)`}
        fillRule="evenodd"
      />

      {/* Tactile mineral limewash texture strictly bounded to reveal ring */}
      <rect
        x="0"
        y="0"
        width={VB_W}
        height={VB_H}
        filter={`url(#${noiseId})`}
        opacity="0.045"
        clipPath={`url(#${clipRingId})`}
        style={{ mixBlendMode: "multiply" }}
      />

      {/* Bright upward-facing trapezoidal sill creating crisp natural miter corners */}
      <path ref={sillRef} d={initial.sill} fill={`url(#${idPrefix}-wall-sill)`} />

      {/* Ultra-soft recessed contact lip separating glass depth from inner plaster edge */}
      <path
        ref={innerLipRef}
        d={initial.inner}
        stroke="var(--a3-plaster-lip)"
        strokeWidth="0.9"
        fill="none"
      />
    </svg>
  );
}

export function ArchWindowPortal({
  activeCard,
  total,
  springX,
  springY,
  onHoverChange,
  onCycle,
}: ArchWindowPortalProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const clipInnerId = `${idPrefix}-inner-clip`;
  const clipRingId = `${idPrefix}-ring-clip`;
  const noiseId = `${idPrefix}-limewash`;

  const reducedMotion = useReducedMotion();
  const dragStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const innerClipRef = useRef<SVGPathElement>(null);
  const ringClipRef = useRef<SVGPathElement>(null);
  const ringBaseRef = useRef<SVGPathElement>(null);
  const ringSideRef = useRef<SVGPathElement>(null);
  const ringVaultRef = useRef<SVGPathElement>(null);
  const sillRef = useRef<SVGPathElement>(null);
  const innerLipRef = useRef<SVGPathElement>(null);
  const imgLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const apply = (nx: number, ny: number) => {
      const dx = reducedMotion ? 0 : -nx * 7.5;
      const dy = reducedMotion ? 0 : -ny * 5.2;
      const g = buildPlasterReveal(dx, dy);

      innerClipRef.current?.setAttribute("d", g.inner);
      ringClipRef.current?.setAttribute("d", g.revealRing);
      ringBaseRef.current?.setAttribute("d", g.revealRing);
      ringSideRef.current?.setAttribute("d", g.revealRing);
      ringVaultRef.current?.setAttribute("d", g.revealRing);
      sillRef.current?.setAttribute("d", g.sill);
      innerLipRef.current?.setAttribute("d", g.inner);

      if (imgLayerRef.current) {
        imgLayerRef.current.style.transform = `translate3d(${g.imgX.toFixed(2)}px, ${g.imgY.toFixed(2)}px, 0)`;
      }
    };

    apply(0, 0);
    if (reducedMotion) return;

    let latestX = 0;
    let latestY = 0;
    const unsubX = springX.on("change", (v) => {
      latestX = v;
      apply(latestX, latestY);
    });
    const unsubY = springY.on("change", (v) => {
      latestY = v;
      apply(latestX, latestY);
    });

    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY, reducedMotion]);

  const initial = buildPlasterReveal(0, 0);

  return (
    <button
      type="button"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
      onPointerDown={(event) => {
        dragStartX.current = event.clientX;
        didSwipe.current = false;
      }}
      onPointerUp={(event) => {
        if (dragStartX.current === null) return;
        const delta = event.clientX - dragStartX.current;
        dragStartX.current = null;
        if (Math.abs(delta) > 36) {
          didSwipe.current = true;
          onCycle(delta < 0 ? 1 : -1);
        }
      }}
      onClick={() => {
        if (didSwipe.current) {
          didSwipe.current = false;
          return;
        }
        onCycle(1);
      }}
      aria-label={`Architectural window view ${activeCard.index} of 0${total}: ${activeCard.label}`}
      className="group relative aspect-[300/430] w-[clamp(12rem,20.5vw,18.5rem)] cursor-pointer touch-pan-y border-0 bg-transparent p-0 focus-visible:outline-offset-6"
    >
      {/* Dynamic SVG clipPath matching the recessed interior opening */}
      <svg
        width="0"
        height="0"
        className="pointer-events-none absolute"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipInnerId} clipPathUnits="objectBoundingBox">
            <path
              ref={innerClipRef}
              d={initial.inner}
              transform={`scale(${1 / VB_W} ${1 / VB_H})`}
            />
          </clipPath>
        </defs>
      </svg>

      {/* Recessed Exterior World Layer (seen FROM INSIDE the room looking OUT) */}
      <div
        style={{ clipPath: `url(#${clipInnerId})` }}
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--a3-subtle)]"
      >
        <div
          ref={imgLayerRef}
          className="absolute inset-[-10%] will-change-transform"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.img
              key={activeCard.id}
              src={activeCard.image}
              alt={activeCard.imageAlt}
              draggable={false}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={
                reducedMotion
                  ? { duration: 0.15 }
                  : { duration: 0.95, ease: STUDIO_EASE }
              }
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
        </div>

        {/* Soft overcast daylight glow & subtle recessed edge falloff */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 34%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.09) 100%)",
          }}
        />
      </div>

      {/* Photorealistic Zero-Outline Carved Limewash Plaster Reveal */}
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <defs>
          {/* Left-to-right ambient plaster shading across the continuous reveal */}
          <linearGradient id={`${idPrefix}-side`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--a3-plaster-left)" />
            <stop offset="48%" stopColor="var(--a3-plaster-vault)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--a3-plaster-right)" />
          </linearGradient>

          {/* Deeper shaded curved vault underside receding smoothly into opening */}
          <linearGradient id={`${idPrefix}-vault`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--a3-plaster-vault)" stopOpacity="0.92" />
            <stop offset="38%" stopColor="var(--a3-plaster-vault)" stopOpacity="0.42" />
            <stop offset="100%" stopColor="var(--a3-plaster-vault)" stopOpacity="0" />
          </linearGradient>

          {/* Sunlit upward-facing trapezoidal sill (brighter than front wall) */}
          <linearGradient id={`${idPrefix}-sill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--a3-plaster-sill-back)" />
            <stop offset="100%" stopColor="var(--a3-plaster-sill-front)" />
          </linearGradient>

          {/* Whisper-fine mineral limewash plaster grain */}
          <filter id={noiseId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.95"
              numOctaves="3"
              stitchTiles="stitch"
              result="grain"
            />
            <feColorMatrix
              type="saturate"
              values="0"
              in="grain"
              result="monoGrain"
            />
          </filter>

          <clipPath id={clipRingId}>
            <path ref={ringClipRef} d={initial.revealRing} clipRule="evenodd" />
          </clipPath>
        </defs>

        {/* Continuous seamless plaster ring (NO black strokes, NO hard jamb seams) */}
        <path
          ref={ringBaseRef}
          d={initial.revealRing}
          fill="var(--a3-plaster-left)"
          fillRule="evenodd"
        />
        <path
          ref={ringSideRef}
          d={initial.revealRing}
          fill={`url(#${idPrefix}-side)`}
          fillRule="evenodd"
        />
        <path
          ref={ringVaultRef}
          d={initial.revealRing}
          fill={`url(#${idPrefix}-vault)`}
          fillRule="evenodd"
        />

        {/* Subtle tactile mineral limewash texture clipped strictly to plaster reveal */}
        <rect
          x="0"
          y="0"
          width={VB_W}
          height={VB_H}
          filter={`url(#${noiseId})`}
          opacity="0.045"
          clipPath={`url(#${clipRingId})`}
          style={{ mixBlendMode: "multiply" }}
        />

        {/* Bright upward-facing trapezoidal sill creating crisp natural miter corners */}
        <path ref={sillRef} d={initial.sill} fill={`url(#${idPrefix}-sill)`} />

        {/* Ultra-soft recessed contact lip separating glass depth from inner plaster edge */}
        <path
          ref={innerLipRef}
          d={initial.inner}
          stroke="var(--a3-plaster-lip)"
          strokeWidth="0.9"
          fill="none"
        />
      </svg>
    </button>
  );
}
