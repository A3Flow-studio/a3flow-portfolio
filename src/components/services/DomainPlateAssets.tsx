import { motion } from "motion/react";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

export type DomainSlug = "ai" | "game" | "saas" | "erp" | "web3";

interface DomainPlateAssetProps {
  id: DomainSlug;
  reducedMotion: boolean;
}

const GRID_PROPS = {
  fill: "none",
  stroke: "currentColor",
  strokeOpacity: 0.28,
  strokeWidth: 0.85,
} as const;

const HERO_PROPS = {
  fill: "none",
  stroke: "currentColor",
  strokeOpacity: 0.95,
  strokeWidth: 1.2,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
} as const;

function useDrawMotion(reducedMotion: boolean, delay = 0) {
  return {
    initial: reducedMotion ? false : { pathLength: 0, opacity: 0.2 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      duration: reducedMotion ? 0 : 0.42,
      delay: reducedMotion ? 0 : delay,
      ease: STUDIO_EASE,
    },
  } as const;
}

export function DomainPlateAsset({
  id,
  reducedMotion,
}: DomainPlateAssetProps) {
  const drawBase = useDrawMotion(reducedMotion, 0);
  const drawHero = useDrawMotion(reducedMotion, 0.08);

  return (
    <svg
      viewBox="0 0 160 90"
      aria-hidden="true"
      className="size-full text-[var(--a3-on-ink)]"
      shapeRendering="geometricPrecision"
    >
      {id === "ai" ? (
        <>
          <motion.path
            d="M 22 45 H 138 M 80 12 V 78 M 34 15 H 126 V 75 H 34 Z"
            {...GRID_PROPS}
            {...drawBase}
          />
          <motion.path
            d="M 80 15 L 112 45 L 80 75 L 48 45 Z M 34 45 L 80 15 M 126 45 L 80 15 M 34 45 L 80 75 M 126 45 L 80 75"
            {...HERO_PROPS}
            {...drawHero}
          />
          <motion.path
            d="M 80 31 L 94 45 L 80 59 L 66 45 Z"
            fill="currentColor"
            fillOpacity={0.95}
            initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
              delay: reducedMotion ? 0 : 0.14,
              ease: STUDIO_EASE,
            }}
            style={{ transformOrigin: "80px 45px" }}
          />
          <circle cx="34" cy="45" r="2.6" fill="currentColor" />
          <circle cx="126" cy="45" r="2.6" fill="currentColor" />
          <circle cx="80" cy="15" r="2.2" fill="currentColor" />
          <circle cx="80" cy="75" r="2.2" fill="currentColor" />
        </>
      ) : id === "game" ? (
        <>
          {/* 4x4 Isometric Perspective Floor Grid */}
          <motion.path
            d="
              M 80 20 L 126 46 L 80 72 L 34 46 Z
              M 68.5 26.5 L 114.5 52.5
              M 57 33 L 103 59
              M 45.5 39.5 L 91.5 65.5
              M 91.5 26.5 L 45.5 52.5
              M 103 33 L 57 59
              M 114.5 39.5 L 68.5 65.5
            "
            {...GRID_PROPS}
            {...drawBase}
          />
          {/* Floating Isometric Cube */}
          <motion.g
            initial={reducedMotion ? false : { y: 4, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.36,
              delay: reducedMotion ? 0 : 0.08,
              ease: STUDIO_EASE,
            }}
          >
            <path
              d="M 80 18 L 96 27 L 80 36 L 64 27 Z"
              fill="currentColor"
              fillOpacity={0.98}
            />
            <path
              d="M 64 27 L 80 36 L 80 54 L 64 45 Z"
              fill="currentColor"
              fillOpacity={0.62}
            />
            <path
              d="M 80 36 L 96 27 L 96 45 L 80 54 Z"
              fill="currentColor"
              fillOpacity={0.34}
            />
            <path
              d="M 80 18 L 96 27 V 45 L 80 54 L 64 45 V 27 Z M 64 27 L 80 36 L 96 27 M 80 36 V 54"
              {...HERO_PROPS}
              strokeOpacity={0.85}
              strokeWidth={0.9}
            />
          </motion.g>
        </>
      ) : id === "saas" ? (
        <>
          <motion.path
            d="M 24 14 H 136 V 76 H 24 Z"
            {...HERO_PROPS}
            {...drawHero}
          />
          <motion.path
            d="M 24 27 H 136 M 52 27 V 76 M 96 27 V 54 M 52 54 H 136"
            {...GRID_PROPS}
            strokeOpacity={0.45}
            {...drawBase}
          />
          <circle cx="32" cy="20.5" r="1.4" fill="currentColor" />
          <circle cx="38" cy="20.5" r="1.4" fill="currentColor" fillOpacity={0.55} />
          <circle cx="44" cy="20.5" r="1.4" fill="currentColor" fillOpacity={0.3} />
          <motion.rect
            x="58"
            y="33"
            width="32"
            height="15"
            fill="currentColor"
            fillOpacity={0.18}
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={0.8}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: 0.14 }}
          />
          <motion.rect
            x="58"
            y="60"
            width="72"
            height="10"
            fill="currentColor"
            fillOpacity={0.92}
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.35,
              delay: reducedMotion ? 0 : 0.12,
              ease: STUDIO_EASE,
            }}
            style={{ transformOrigin: "58px 65px" }}
          />
          <path
            d="M 31 36 H 45 M 31 44 H 42 M 31 52 H 44"
            stroke="currentColor"
            strokeOpacity={0.5}
            strokeWidth={1}
          />
        </>
      ) : id === "erp" ? (
        <>
          <motion.path
            d="M 22 16 H 138 V 74 H 22 Z"
            {...HERO_PROPS}
            {...drawHero}
          />
          <motion.path
            d="M 51 16 V 74 M 80 16 V 74 M 109 16 V 74 M 22 29 H 138 M 22 44 H 138 M 22 59 H 138"
            {...GRID_PROPS}
            strokeOpacity={0.36}
            {...drawBase}
          />
          <motion.rect
            x="27"
            y="34"
            width="46"
            height="5.5"
            fill="currentColor"
            fillOpacity={0.94}
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: 0.1, ease: STUDIO_EASE }}
            style={{ transformOrigin: "27px 36px" }}
          />
          <motion.rect
            x="56"
            y="49"
            width="50"
            height="5.5"
            fill="currentColor"
            fillOpacity={0.72}
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: 0.15, ease: STUDIO_EASE }}
            style={{ transformOrigin: "56px 51px" }}
          />
          <motion.rect
            x="86"
            y="64"
            width="46"
            height="5.5"
            fill="currentColor"
            fillOpacity={0.94}
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: 0.2, ease: STUDIO_EASE }}
            style={{ transformOrigin: "86px 66px" }}
          />
        </>
      ) : (
        <>
          {/* Hexagonal Decentralized Mesh (Web3) */}
          <motion.path
            d="
              M 80 14 L 107 29.5 V 60.5 L 80 76 L 53 60.5 V 29.5 Z
              M 80 14 V 76
              M 53 29.5 L 107 60.5
              M 107 29.5 L 53 60.5
            "
            {...GRID_PROPS}
            strokeOpacity={0.42}
            {...drawBase}
          />
          <motion.path
            d="M 80 30 L 93 37.5 V 52.5 L 80 60 L 67 52.5 V 37.5 Z"
            fill="currentColor"
            fillOpacity={0.22}
            stroke="currentColor"
            strokeOpacity={0.95}
            strokeWidth={1.2}
            {...drawHero}
          />
          <motion.path
            d="M 80 38 L 86 41.5 V 48.5 L 80 52 L 74 48.5 V 41.5 Z"
            fill="currentColor"
            fillOpacity={0.98}
            initial={reducedMotion ? false : { scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: 0.14, ease: STUDIO_EASE }}
            style={{ transformOrigin: "80px 45px" }}
          />
          <circle cx="80" cy="14" r="2.4" fill="currentColor" />
          <circle cx="107" cy="29.5" r="2.4" fill="currentColor" />
          <circle cx="107" cy="60.5" r="2.4" fill="currentColor" />
          <circle cx="80" cy="76" r="2.4" fill="currentColor" />
          <circle cx="53" cy="60.5" r="2.4" fill="currentColor" />
          <circle cx="53" cy="29.5" r="2.4" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
