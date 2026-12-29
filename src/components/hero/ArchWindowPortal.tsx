import { animate, type MotionValue, useMotionValue } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "../../lib/motion";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

interface ArchWindowPortalProps {
  image: string;
  imageAlt: string;
  label: string;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  onHoverChange: (hovered: boolean) => void;
}

/* Tall graceful Roman arch proportions matching the limewash plaster reference */
const VB_W = 300;
const VB_H = 430;

/* Outer wall cutout, completely flush with the room wall (zero strokes, zero shadow) */
const OUTER_X1 = 10;
const OUTER_X2 = 290;
const OUTER_SPRING_Y = 152;
const OUTER_R = 140;
const OUTER_BOT = 418;

/* Recessed inner opening, shifts subtly in 1-point perspective */
const BASE_IN_X1 = 27;
const BASE_IN_X2 = 273;
const BASE_IN_SPRING_Y = 160;
const BASE_IN_R = 123;
const BASE_IN_BOT = 398;

function archPath(
  x1: number,
  x2: number,
  springY: number,
  r: number,
  bot: number
): string {
  return `M ${x1.toFixed(2)} ${bot.toFixed(2)} L ${x1.toFixed(2)} ${springY.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${x2.toFixed(2)} ${springY.toFixed(2)} L ${x2.toFixed(2)} ${bot.toFixed(2)} Z`;
}

function buildPlasterReveal(
  dx: number,
  dy: number,
  ox = 0,
  oy = 0,
  scale = 1
) {
  const tx = (x: number) => ox + x * scale;
  const ty = (y: number) => oy + y * scale;

  const ox1 = tx(OUTER_X1);
  const ox2 = tx(OUTER_X2);
  const oyS = ty(OUTER_SPRING_Y);
  const or = OUTER_R * scale;
  const oyB = ty(OUTER_BOT);

  const ix1 = tx(BASE_IN_X1 + dx);
  const ix2 = tx(BASE_IN_X2 + dx);
  const iyS = ty(BASE_IN_SPRING_Y + dy);
  const ir = BASE_IN_R * scale;
  const iyB = ty(BASE_IN_BOT + dy);

  const outer = archPath(ox1, ox2, oyS, or, oyB);
  const inner = archPath(ix1, ix2, iyS, ir, iyB);

  /* Continuous evenodd plaster ring, zero seams between jambs and curved vault */
  const revealRing = `${outer} ${inner}`;

  /* Bright upward-facing sunlit trapezoidal sill creating natural tonal miter corners */
  const sill = `M ${ox1.toFixed(2)} ${oyB.toFixed(2)} L ${ix1.toFixed(2)} ${iyB.toFixed(2)} L ${ix2.toFixed(2)} ${iyB.toFixed(2)} L ${ox2.toFixed(2)} ${oyB.toFixed(2)} Z`;

  /* Subtle exterior daylight parallax (stronger opposite shift = looking through wall depth) */
  const imgX = -dx * 2.2;
  const imgY = -dy * 1.9;

  return { outer, inner, revealRing, sill, imgX, imgY };
}

export interface ArchPortalWallSvgProps {
  scrollYProgress: MotionValue<number>;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  outsideArchClipId?: string;
  ready?: boolean;
  reducedMotion?: boolean;
}

/**
 * Strictly 1:1 viewport-sized carved limewash plaster wall SVG (`0..W × 0..H`).
 * Updates arch cutout path coordinates directly via SVG DOM refs on scroll
 * and pointer movement, avoiding giant CSS-scaled GPU textures, `feTurbulence`
 * filters, and Chromium tile-cache eviction when scrolling between Hero and Footer.
 */
export function ArchPortalWallSvg({
  scrollYProgress,
  springX,
  springY,
  outsideArchClipId,
  ready = true,
  reducedMotion = false,
}: ArchPortalWallSvgProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const skylightId = `${idPrefix}-wall-skylight`;
  const sideGradId = `${idPrefix}-wall-side`;
  const vaultGradId = `${idPrefix}-wall-vault`;
  const sillGradId = `${idPrefix}-wall-sill`;

  const svgRef = useRef<SVGSVGElement>(null);
  const wallBaseRef = useRef<SVGPathElement>(null);
  const wallSkyRef = useRef<SVGPathElement>(null);
  const outsideArchClipRef = useRef<SVGPathElement>(null);
  const ringBaseRef = useRef<SVGPathElement>(null);
  const ringSideRef = useRef<SVGPathElement>(null);
  const ringVaultRef = useRef<SVGPathElement>(null);
  const sillRef = useRef<SVGPathElement>(null);
  const innerLipRef = useRef<SVGPathElement>(null);
  const apertureOpen = useMotionValue(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) {
      apertureOpen.set(1);
      return;
    }
    if (ready) {
      const controls = animate(apertureOpen, 1, {
        duration: 0.96,
        delay: 0.12,
        ease: STUDIO_EASE,
      });
      return () => controls.stop();
    }
    apertureOpen.set(0);
  }, [ready, reducedMotion, apertureOpen]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    let size = {
      w: svg.clientWidth || 1440,
      h: svg.clientHeight || 900,
    };
    let latestP = scrollYProgress.get();
    let latestX = springX.get();
    let latestY = springY.get();
    let latestOpen = apertureOpen.get();

    const apply = (p: number, nx: number, ny: number, open: number) => {
      const W = size.w;
      const H = size.h;

      if (p >= 0.85) {
        svg.style.opacity = "0";
        svg.style.visibility = "hidden";
        return;
      }

      svg.style.visibility = "visible";
      svg.style.opacity =
        p > 0.76 ? Math.max(0, 1 - (p - 0.76) / 0.09).toFixed(3) : "1";

      const effectiveOpen = reducedMotion ? 1 : Math.max(open, Math.min(1, p * 10));
      const openScale = 0.64 + 0.36 * effectiveOpen;
      const openYOffset = (1 - effectiveOpen) * 32;

      const baseW = Math.min(296, Math.max(192, W * 0.205));
      const baseH = baseW * (VB_H / VB_W);
      const maxZoom = Math.max((W * 1.42) / baseW, (H * 1.55) / baseH);
      const t = Math.max(0, Math.min(1, p / 0.84));
      const zoom = 1 + (maxZoom - 1) * Math.pow(t, 2.15);

      const cx = W * 0.5;
      const cy = H * (0.46 + 0.04 * Math.min(1, p * 2)) + openYOffset;
      const curW = baseW * openScale * zoom;
      const curH = baseH * openScale * zoom;
      const s = curW / VB_W;
      const ox = cx - curW * 0.5;
      const oy = cy - curH * 0.5;

      const damp = Math.max(0, 1 - p * 2.5);
      const dx = reducedMotion ? 0 : -nx * 7.5 * damp;
      const dy = reducedMotion ? 0 : -ny * 5.2 * damp;

      const g = buildPlasterReveal(dx, dy, ox, oy, s);
      const wallPath = `M 0 0 H ${W.toFixed(1)} V ${H.toFixed(1)} H 0 Z ${g.outer}`;

      wallBaseRef.current?.setAttribute("d", wallPath);
      wallSkyRef.current?.setAttribute("d", wallPath);
      outsideArchClipRef.current?.setAttribute("d", wallPath);
      ringBaseRef.current?.setAttribute("d", g.revealRing);
      ringSideRef.current?.setAttribute("d", g.revealRing);
      ringVaultRef.current?.setAttribute("d", g.revealRing);
      sillRef.current?.setAttribute("d", g.sill);
      innerLipRef.current?.setAttribute("d", g.inner);
      innerLipRef.current?.setAttribute(
        "stroke-width",
        Math.min(2.4, Math.max(0.9, 0.9 * Math.sqrt(zoom))).toFixed(2)
      );
    };

    const syncViewBox = () => {
      svg.setAttribute("viewBox", `0 0 ${size.w} ${size.h}`);
      apply(latestP, latestX, latestY, latestOpen);
    };

    syncViewBox();

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width <= 0 || rect.height <= 0) return;
      size = { w: rect.width, h: rect.height };
      syncViewBox();
    });
    ro.observe(svg);

    const unsubP = scrollYProgress.on("change", (v) => {
      latestP = v;
      apply(latestP, latestX, latestY, latestOpen);
    });
    const unsubX = reducedMotion
      ? () => {}
      : springX.on("change", (v) => {
          latestX = v;
          apply(latestP, latestX, latestY, latestOpen);
        });
    const unsubY = reducedMotion
      ? () => {}
      : springY.on("change", (v) => {
          latestY = v;
          apply(latestP, latestX, latestY, latestOpen);
        });
    const unsubOpen = reducedMotion
      ? () => {}
      : apertureOpen.on("change", (v) => {
          latestOpen = v;
          apply(latestP, latestX, latestY, latestOpen);
        });

    return () => {
      ro.disconnect();
      unsubP();
      unsubX();
      unsubY();
      unsubOpen();
    };
  }, [scrollYProgress, springX, springY, apertureOpen, reducedMotion]);

  const initW = 1440;
  const initH = 900;
  const initBaseW = Math.min(296, Math.max(192, initW * 0.205));
  const initBaseH = initBaseW * (VB_H / VB_W);
  const initScale = initBaseW / VB_W;
  const initOx = initW * 0.5 - initBaseW * 0.5;
  const initOy = initH * 0.46 - initBaseH * 0.5;
  const initial = buildPlasterReveal(0, 0, initOx, initOy, initScale);
  const initialWallPath = `M 0 0 H ${initW} V ${initH} H 0 Z ${initial.outer}`;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${initW} ${initH}`}
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        {outsideArchClipId ? (
          <clipPath id={outsideArchClipId} clipPathUnits="userSpaceOnUse">
            <path
              ref={outsideArchClipRef}
              d={initialWallPath}
              clipRule="evenodd"
            />
          </clipPath>
        ) : null}

        {/* Soft overhead Option 3 skylight wash bounded to the exact viewport */}
        <radialGradient id={skylightId} cx="50%" cy="36%" r="60%">
          <stop offset="0%" stopColor="var(--a3-quiet-glow)" stopOpacity="1" />
          <stop offset="58%" stopColor="var(--a3-quiet-glow)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--a3-quiet-edge)" stopOpacity="1" />
        </radialGradient>

        {/* Left-to-right ambient plaster shading across the continuous reveal */}
        <linearGradient id={sideGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--a3-plaster-left)" />
          <stop
            offset="48%"
            stopColor="var(--a3-plaster-vault)"
            stopOpacity="0.45"
          />
          <stop offset="100%" stopColor="var(--a3-plaster-right)" />
        </linearGradient>

        {/* Deeper shaded curved vault underside receding smoothly into opening */}
        <linearGradient id={vaultGradId} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="var(--a3-plaster-vault)"
            stopOpacity="0.92"
          />
          <stop
            offset="38%"
            stopColor="var(--a3-plaster-vault)"
            stopOpacity="0.42"
          />
          <stop offset="100%" stopColor="var(--a3-plaster-vault)" stopOpacity="0" />
        </linearGradient>

        {/* Sunlit upward-facing trapezoidal sill (brighter than front wall) */}
        <linearGradient id={sillGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--a3-plaster-sill-back)" />
          <stop offset="100%" stopColor="var(--a3-plaster-sill-front)" />
        </linearGradient>
      </defs>

      {/* Full-viewport quiet plaster wall apron with outer arch cutout */}
      <path
        ref={wallBaseRef}
        d={initialWallPath}
        fill="var(--a3-bg)"
        fillRule="evenodd"
      />
      <path
        ref={wallSkyRef}
        d={initialWallPath}
        fill={`url(#${skylightId})`}
        fillRule="evenodd"
      />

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
        fill={`url(#${sideGradId})`}
        fillRule="evenodd"
      />
      <path
        ref={ringVaultRef}
        d={initial.revealRing}
        fill={`url(#${vaultGradId})`}
        fillRule="evenodd"
      />

      {/* Bright upward-facing trapezoidal sill creating crisp natural miter corners */}
      <path ref={sillRef} d={initial.sill} fill={`url(#${sillGradId})`} />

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
  image,
  imageAlt,
  label,
  springX,
  springY,
  onHoverChange,
}: ArchWindowPortalProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const clipInnerId = `${idPrefix}-inner-clip`;

  const reducedMotion = useReducedMotion();

  const innerClipRef = useRef<SVGPathElement>(null);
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
    <div
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      role="img"
      aria-label={`Architectural window view: ${label}`}
      className="group relative aspect-[300/430] w-[clamp(12rem,20.5vw,18.5rem)] border-0 bg-transparent p-0"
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
        <div ref={imgLayerRef} className="absolute inset-[-10%]">
          <img
            src={image}
            alt={imageAlt}
            draggable={false}
            className="absolute inset-0 size-full object-cover"
          />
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
            <stop
              offset="48%"
              stopColor="var(--a3-plaster-vault)"
              stopOpacity="0.45"
            />
            <stop offset="100%" stopColor="var(--a3-plaster-right)" />
          </linearGradient>

          {/* Deeper shaded curved vault underside receding smoothly into opening */}
          <linearGradient id={`${idPrefix}-vault`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--a3-plaster-vault)"
              stopOpacity="0.92"
            />
            <stop
              offset="38%"
              stopColor="var(--a3-plaster-vault)"
              stopOpacity="0.42"
            />
            <stop
              offset="100%"
              stopColor="var(--a3-plaster-vault)"
              stopOpacity="0"
            />
          </linearGradient>

          {/* Sunlit upward-facing trapezoidal sill (brighter than front wall) */}
          <linearGradient id={`${idPrefix}-sill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--a3-plaster-sill-back)" />
            <stop offset="100%" stopColor="var(--a3-plaster-sill-front)" />
          </linearGradient>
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
    </div>
  );
}
