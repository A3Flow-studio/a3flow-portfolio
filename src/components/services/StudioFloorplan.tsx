import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { type MouseEvent, useId, useMemo, useState } from "react";
import type { ServiceItem } from "../../data/a3flowContent";
import {
  ROOM_CONNECTIONS,
  ROOM_DESCRIPTIONS,
  SERVICE_DETAILS,
} from "../../data/serviceDetails";
import { useReducedMotion } from "../../lib/motion";
import { STUDIO_EASE } from "../ui/MotionPrimitives";

export interface StudioFloorplanProps {
  services: ServiceItem[];
  onOpenService: (serviceId: string) => void;
}

const DOOR_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.8,
};

const MORPH_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 32,
  mass: 0.75,
};

function getServiceById(services: ServiceItem[], id: string): ServiceItem {
  return services.find((item) => item.id === id) ?? services[0];
}

function handleClientNav(
  event: MouseEvent<HTMLAnchorElement>,
  serviceId: string,
  onOpenService: (serviceId: string) => void
) {
  if (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  ) {
    return;
  }
  event.preventDefault();
  onOpenService(serviceId);
}

interface DimensionCaliperProps {
  label: string;
  count: string;
  highlighted: boolean;
  delay: number;
  reducedMotion: boolean;
  className?: string;
}

function DimensionCaliper({
  label,
  count,
  highlighted,
  delay,
  reducedMotion,
  className = "",
}: DimensionCaliperProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <span
          className={`font-display text-sm font-medium tracking-[-0.015em] transition-colors duration-300 ${
            highlighted ? "text-[var(--a3-ink)]" : "text-[var(--a3-ink)]/82"
          }`}
        >
          {label}
        </span>
        <span
          className={`text-xs tabular-nums transition-colors duration-300 ${
            highlighted ? "text-[var(--a3-ink)]" : "text-[var(--a3-mute)]"
          }`}
        >
          {count}
        </span>
      </div>
      <div aria-hidden="true" className="relative flex items-center">
        <motion.span
          initial={reducedMotion ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.35, delay, ease: STUDIO_EASE }}
          className={`block h-2 w-px shrink-0 origin-bottom transition-colors duration-300 ${
            highlighted ? "bg-[var(--a3-ink)]" : "bg-[var(--a3-ink)]/55"
          }`}
        />
        <motion.span
          initial={reducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay, ease: STUDIO_EASE }}
          className={`block h-px flex-1 origin-left transition-colors duration-300 ${
            highlighted ? "bg-[var(--a3-ink)]" : "bg-[var(--a3-ink)]/50"
          }`}
        />
        <motion.span
          initial={reducedMotion ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{
            duration: 0.35,
            delay: reducedMotion ? 0 : delay + 0.45,
            ease: STUDIO_EASE,
          }}
          className={`block h-2 w-px shrink-0 origin-bottom transition-colors duration-300 ${
            highlighted ? "bg-[var(--a3-ink)]" : "bg-[var(--a3-ink)]/55"
          }`}
        />
      </div>
    </div>
  );
}

interface FloorplanDoorProps {
  direction: "left" | "right" | "down";
  targetActive: boolean;
  connectedActive: boolean;
  restBgVar: "var(--a3-bg)" | "var(--a3-floor-wing)";
  arcDelay: number;
  reducedMotion: boolean;
  className: string;
}

function FloorplanDoor({
  direction,
  targetActive,
  connectedActive,
  restBgVar,
  arcDelay,
  reducedMotion,
  className,
}: FloorplanDoorProps) {
  const strokeColor = targetActive ? "var(--a3-on-ink)" : "var(--a3-ink)";
  const maskColor = targetActive ? "var(--a3-ink)" : restBgVar;

  const restAngle = direction === "left" ? -22 : 22;
  const targetAngle = reducedMotion || connectedActive ? 0 : restAngle;

  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 size-[40px] overflow-visible ${className}`}
    >
      {direction === "left" ? (
        <>
          <rect
            x="38"
            y="0"
            width="4"
            height="40"
            fill={maskColor}
            className="transition-[fill] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          />
          <g
            className={`transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              connectedActive ? "opacity-100" : "opacity-65"
            }`}
          >
            <motion.path
              d="M 0 0 A 40 40 0 0 0 40 40"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : arcDelay,
                ease: STUDIO_EASE,
              }}
              className="transition-[stroke] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            <g transform="translate(40, 0)">
              <motion.g
                initial={reducedMotion ? false : { rotate: restAngle }}
                animate={{ rotate: targetAngle }}
                transition={reducedMotion ? { duration: 0 } : DOOR_SPRING}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="-40"
                  y2="0"
                  stroke={strokeColor}
                  strokeWidth="1.25"
                  className="transition-[stroke] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                />
              </motion.g>
            </g>
          </g>
        </>
      ) : direction === "right" ? (
        <>
          <rect
            x="-2"
            y="0"
            width="4"
            height="40"
            fill={maskColor}
            className="transition-[fill] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          />
          <g
            className={`transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              connectedActive ? "opacity-100" : "opacity-65"
            }`}
          >
            <motion.path
              d="M 40 0 A 40 40 0 0 1 0 40"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : arcDelay,
                ease: STUDIO_EASE,
              }}
              className="transition-[stroke] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            <g transform="translate(0, 0)">
              <motion.g
                initial={reducedMotion ? false : { rotate: restAngle }}
                animate={{ rotate: targetAngle }}
                transition={reducedMotion ? { duration: 0 } : DOOR_SPRING}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="40"
                  y2="0"
                  stroke={strokeColor}
                  strokeWidth="1.25"
                  className="transition-[stroke] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                />
              </motion.g>
            </g>
          </g>
        </>
      ) : (
        <>
          <rect
            x="0"
            y="-2"
            width="40"
            height="4"
            fill={maskColor}
            className="transition-[fill] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          />
          <g
            className={`transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              connectedActive ? "opacity-100" : "opacity-65"
            }`}
          >
            <motion.path
              d="M 40 40 A 40 40 0 0 1 0 0"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : arcDelay,
                ease: STUDIO_EASE,
              }}
              className="transition-[stroke] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            <g transform="translate(40, 0)">
              <motion.g
                initial={reducedMotion ? false : { rotate: restAngle }}
                animate={{ rotate: targetAngle }}
                transition={reducedMotion ? { duration: 0 } : DOOR_SPRING}
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="40"
                  stroke={strokeColor}
                  strokeWidth="1.25"
                  className="transition-[stroke] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                />
              </motion.g>
            </g>
          </g>
        </>
      )}
    </svg>
  );
}

interface FloorplanRoomProps {
  item: ServiceItem;
  isActive: boolean;
  compact?: boolean;
  entranceDelay: number;
  kineticGroupId: string;
  reducedMotion: boolean;
  onActivate: () => void;
  onOpenService: (serviceId: string) => void;
}

function FloorplanRoom({
  item,
  isActive,
  compact = false,
  entranceDelay,
  kineticGroupId,
  reducedMotion,
  onActivate,
  onOpenService,
}: FloorplanRoomProps) {
  const shortDesc = ROOM_DESCRIPTIONS[item.id] ?? item.description;

  return (
    <motion.a
      href={`/services/${item.id}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={(event) => handleClientNav(event, item.id, onOpenService)}
      whileTap={reducedMotion ? undefined : { scale: 0.992 }}
      transition={{ duration: 0.14, ease: STUDIO_EASE }}
      className="group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-visible border-0 bg-transparent p-5 text-left no-underline focus-visible:outline-offset-[-3px] xl:p-6"
    >
      {/* Shared Obsidian Morph Slab */}
      {isActive ? (
        <motion.div
          layoutId={`${kineticGroupId}-obsidian`}
          aria-hidden="true"
          transition={reducedMotion ? { duration: 0.01 } : MORPH_SPRING}
          className="pointer-events-none absolute inset-0 z-[5] bg-[var(--a3-ink)]"
        />
      ) : null}

      {/* Top Index, Room Title & Crisp Summary */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.45,
          delay: reducedMotion ? 0 : entranceDelay,
          ease: STUDIO_EASE,
        }}
        className="relative z-20 flex flex-col overflow-hidden"
      >
        <span className="block overflow-hidden">
          <motion.span
            initial={reducedMotion ? false : { y: "100%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: reducedMotion ? 0 : 0.42,
              delay: reducedMotion ? 0 : entranceDelay,
              ease: STUDIO_EASE,
            }}
            className={`block text-xs tracking-[0.04em] tabular-nums transition-colors duration-300 ${
              isActive ? "text-[var(--a3-on-ink)]/60" : "text-[var(--a3-mute)]"
            }`}
          >
            {item.index}
          </motion.span>
        </span>

        <h2 className="m-0 mt-2.5 overflow-hidden font-display text-[clamp(1.3rem,1.8vw,1.8rem)] font-normal leading-[1.08] tracking-[-0.025em]">
          <motion.span
            initial={reducedMotion ? false : { y: "100%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: reducedMotion ? 0 : 0.5,
              delay: reducedMotion ? 0 : entranceDelay + 0.04,
              ease: STUDIO_EASE,
            }}
            className={`block transition-colors duration-300 ${
              isActive ? "text-[var(--a3-on-ink)]" : "text-[var(--a3-ink)]"
            }`}
          >
            {item.title}
          </motion.span>
        </h2>

        <p
          className={`m-0 mt-2 max-w-[26ch] text-[0.8125rem] leading-[1.52] transition-[color,opacity] duration-300 ${
            compact && isActive
              ? "text-[var(--a3-on-ink)]/76 opacity-0"
              : isActive
                ? "text-[var(--a3-on-ink)]/76 opacity-100"
                : "text-[var(--a3-soft)] opacity-100"
          }`}
        >
          {shortDesc}
        </p>
      </motion.div>

      {/* Bottom Deliverables & Explore Action */}
      <div
        className={`z-20 flex flex-col gap-2 overflow-hidden transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          compact ? "absolute inset-x-0 bottom-0 p-5 xl:p-6" : "relative pt-4"
        } ${
          isActive
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-1.5 opacity-0"
        }`}
      >
        <ul
          className={`m-0 list-none p-0 text-xs leading-[1.52] text-[var(--a3-on-ink)]/74 ${
            compact ? "grid grid-cols-2 gap-x-3 gap-y-0.5" : "flex flex-col"
          }`}
        >
          {item.deliverables.map((deliverable, idx) => (
            <li key={deliverable} className="overflow-hidden">
              <motion.span
                initial={false}
                animate={
                  isActive
                    ? { y: "0%", opacity: 1 }
                    : { y: "100%", opacity: 0 }
                }
                transition={{
                  duration: reducedMotion ? 0.01 : 0.28,
                  delay: reducedMotion || !isActive ? 0 : idx * 0.025,
                  ease: STUDIO_EASE,
                }}
                className="block"
              >
                {deliverable}
              </motion.span>
            </li>
          ))}
        </ul>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--a3-on-ink)]">
          <span>Explore</span>
          <motion.span
            aria-hidden="true"
            animate={{
              x: !reducedMotion && isActive ? 2 : 0,
              y: !reducedMotion && isActive ? -2 : 0,
            }}
            transition={{ duration: 0.24, ease: STUDIO_EASE }}
            className="inline-flex"
          >
            <ArrowUpRight className="size-3.5" />
          </motion.span>
        </span>
      </div>
    </motion.a>
  );
}

const ENTRANCE_DELAYS: Record<string, number> = {
  "ui-ux-systems": 0.04,
  "web-platforms": 0.08,
  "mobile-apps": 0.12,
  "saas-systems": 0.2,
  "ai-automation": 0.24,
  "motion-3d-web": 0.34,
  "game-interactive": 0.38,
};

export function StudioFloorplan({
  services,
  onOpenService,
}: StudioFloorplanProps) {
  const reducedMotion = useReducedMotion();
  const kineticGroupId = useId();

  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [mobileOpenRoomId, setMobileOpenRoomId] = useState<string | null>(null);

  const uiUxSystems = getServiceById(services, "ui-ux-systems");
  const webPlatforms = getServiceById(services, "web-platforms");
  const mobileApps = getServiceById(services, "mobile-apps");
  const saasSystems = getServiceById(services, "saas-systems");
  const aiAutomation = getServiceById(services, "ai-automation");
  const motion3dWeb = getServiceById(services, "motion-3d-web");
  const gameInteractive = getServiceById(services, "game-interactive");

  const activeRoom = useMemo(
    () =>
      activeRoomId ? services.find((s) => s.id === activeRoomId) ?? null : null,
    [activeRoomId, services]
  );

  const activeConnectedTitles = useMemo(() => {
    if (!activeRoomId) return [];
    const connectedIds = ROOM_CONNECTIONS[activeRoomId] ?? [];
    return connectedIds
      .map((id) => services.find((s) => s.id === id)?.title)
      .filter((title): title is string => Boolean(title));
  }, [activeRoomId, services]);

  const activeWingIndex = activeRoomId
    ? SERVICE_DETAILS[activeRoomId]?.wingIndex ?? null
    : null;

  const mobileWings = [
    {
      id: "product-web" as const,
      label: "Product & Web",
      count: "3 disciplines",
      bg: "bg-[var(--a3-bg)]",
      items: [uiUxSystems, webPlatforms, mobileApps],
    },
    {
      id: "systems-ai" as const,
      label: "Systems & AI",
      count: "2 disciplines",
      bg: "bg-[var(--a3-floor-wing)]",
      items: [saasSystems, aiAutomation],
    },
    {
      id: "interactive-tech" as const,
      label: "Interactive Tech",
      count: "2 disciplines",
      bg: "bg-[var(--a3-bg)]",
      items: [motion3dWeb, gameInteractive],
    },
  ];

  return (
    <div>
      {/* Desktop Architectural Studio Floorplan (Kinetic Morph) */}
      <section
        aria-label="Studio floorplan of seven disciplines"
        className="hidden lg:block"
      >
        {/* Dimension Caliper Row */}
        <div className="grid grid-cols-[minmax(0,42fr)_minmax(0,32fr)_minmax(0,26fr)] pb-3">
          <DimensionCaliper
            label="Product & Web"
            count="3 disciplines"
            highlighted={activeWingIndex === "01"}
            delay={0.02}
            reducedMotion={reducedMotion}
            className="pr-1.5"
          />
          <DimensionCaliper
            label="Systems & AI"
            count="2 disciplines"
            highlighted={activeWingIndex === "02"}
            delay={0.16}
            reducedMotion={reducedMotion}
            className="px-1.5"
          />
          <DimensionCaliper
            label="Interactive Tech"
            count="2 disciplines"
            highlighted={activeWingIndex === "03"}
            delay={0.3}
            reducedMotion={reducedMotion}
            className="pl-1.5"
          />
        </div>

        {/* 3-Wing Blueprint Outer Shell */}
        <LayoutGroup id={kineticGroupId}>
          <div
            onMouseLeave={() => setActiveRoomId(null)}
            onBlurCapture={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null
                )
              ) {
                setActiveRoomId(null);
              }
            }}
            className="relative grid h-[620px] w-full grid-cols-[minmax(0,42fr)_minmax(0,32fr)_minmax(0,26fr)] border-2 border-[var(--a3-ink)] xl:h-[660px]"
          >
            {/* Wing 01: Product & Web (01 UI/UX Systems | 02 Web Platforms + 03 Mobile Apps) */}
            <div className="relative grid h-full min-h-0 grid-cols-[minmax(0,42fr)_minmax(0,58fr)] border-r-2 border-[var(--a3-ink)] bg-[var(--a3-bg)]">
              {/* Room 01: UI/UX & Design Systems */}
              <div className="relative h-full min-h-0">
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    delay: reducedMotion ? 0 : 0.04,
                    ease: STUDIO_EASE,
                  }}
                  className="pointer-events-none absolute inset-y-0 right-0 z-20 w-px origin-top bg-[var(--a3-ink)]/65"
                />
                <FloorplanRoom
                  item={uiUxSystems}
                  isActive={activeRoomId === uiUxSystems.id}
                  entranceDelay={ENTRANCE_DELAYS[uiUxSystems.id] ?? 0.04}
                  kineticGroupId={kineticGroupId}
                  reducedMotion={reducedMotion}
                  onActivate={() => setActiveRoomId(uiUxSystems.id)}
                  onOpenService={onOpenService}
                />
                <FloorplanDoor
                  direction="left"
                  targetActive={activeRoomId === uiUxSystems.id}
                  connectedActive={
                    activeRoomId === uiUxSystems.id ||
                    activeRoomId === mobileApps.id
                  }
                  restBgVar="var(--a3-bg)"
                  arcDelay={0.3}
                  reducedMotion={reducedMotion}
                  className="bottom-[10%] right-[-1px]"
                />
              </div>

              {/* Right Split: Room 02 Web Platforms / Room 03 Mobile Apps */}
              <div className="relative grid h-full min-h-0 grid-rows-[minmax(0,62fr)_minmax(0,38fr)]">
                <div className="relative min-h-0">
                  <motion.span
                    aria-hidden="true"
                    initial={reducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.42,
                      delay: reducedMotion ? 0 : 0.1,
                      ease: STUDIO_EASE,
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px origin-left bg-[var(--a3-ink)]/65"
                  />
                  <FloorplanRoom
                    item={webPlatforms}
                    isActive={activeRoomId === webPlatforms.id}
                    entranceDelay={ENTRANCE_DELAYS[webPlatforms.id] ?? 0.08}
                    kineticGroupId={kineticGroupId}
                    reducedMotion={reducedMotion}
                    onActivate={() => setActiveRoomId(webPlatforms.id)}
                    onOpenService={onOpenService}
                  />
                </div>

                <div className="relative min-h-0">
                  <FloorplanRoom
                    item={mobileApps}
                    isActive={activeRoomId === mobileApps.id}
                    compact
                    entranceDelay={ENTRANCE_DELAYS[mobileApps.id] ?? 0.12}
                    kineticGroupId={kineticGroupId}
                    reducedMotion={reducedMotion}
                    onActivate={() => setActiveRoomId(mobileApps.id)}
                    onOpenService={onOpenService}
                  />
                  <FloorplanDoor
                    direction="down"
                    targetActive={activeRoomId === mobileApps.id}
                    connectedActive={
                      activeRoomId === webPlatforms.id ||
                      activeRoomId === mobileApps.id
                    }
                    restBgVar="var(--a3-bg)"
                    arcDelay={0.34}
                    reducedMotion={reducedMotion}
                    className="right-[14%] top-[-1px]"
                  />
                </div>
              </div>
            </div>

            {/* Wing 02: Systems & AI (Warm Stone Surface) */}
            <div className="relative grid h-full min-h-0 grid-rows-[minmax(0,64fr)_minmax(0,36fr)] border-r-2 border-[var(--a3-ink)] bg-[var(--a3-floor-wing)]">
              <div className="relative min-h-0">
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.42,
                    delay: reducedMotion ? 0 : 0.22,
                    ease: STUDIO_EASE,
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px origin-left bg-[var(--a3-ink)]/65"
                />
                <FloorplanRoom
                  item={saasSystems}
                  isActive={activeRoomId === saasSystems.id}
                  entranceDelay={ENTRANCE_DELAYS[saasSystems.id] ?? 0.2}
                  kineticGroupId={kineticGroupId}
                  reducedMotion={reducedMotion}
                  onActivate={() => setActiveRoomId(saasSystems.id)}
                  onOpenService={onOpenService}
                />
                <FloorplanDoor
                  direction="right"
                  targetActive={activeRoomId === saasSystems.id}
                  connectedActive={
                    activeRoomId === webPlatforms.id ||
                    activeRoomId === saasSystems.id
                  }
                  restBgVar="var(--a3-floor-wing)"
                  arcDelay={0.38}
                  reducedMotion={reducedMotion}
                  className="bottom-[10%] left-[-2px]"
                />
              </div>

              <div className="relative min-h-0">
                <FloorplanRoom
                  item={aiAutomation}
                  isActive={activeRoomId === aiAutomation.id}
                  compact
                  entranceDelay={ENTRANCE_DELAYS[aiAutomation.id] ?? 0.24}
                  kineticGroupId={kineticGroupId}
                  reducedMotion={reducedMotion}
                  onActivate={() => setActiveRoomId(aiAutomation.id)}
                  onOpenService={onOpenService}
                />
                <FloorplanDoor
                  direction="down"
                  targetActive={activeRoomId === aiAutomation.id}
                  connectedActive={
                    activeRoomId === saasSystems.id ||
                    activeRoomId === aiAutomation.id
                  }
                  restBgVar="var(--a3-floor-wing)"
                  arcDelay={0.42}
                  reducedMotion={reducedMotion}
                  className="right-[14%] top-[-1px]"
                />
              </div>
            </div>

            {/* Wing 03: Interactive Tech */}
            <div className="relative grid h-full min-h-0 grid-rows-[minmax(0,42fr)_minmax(0,58fr)] bg-[var(--a3-bg)]">
              <div className="relative min-h-0">
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.42,
                    delay: reducedMotion ? 0 : 0.34,
                    ease: STUDIO_EASE,
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px origin-left bg-[var(--a3-ink)]/65"
                />
                <FloorplanRoom
                  item={motion3dWeb}
                  isActive={activeRoomId === motion3dWeb.id}
                  compact
                  entranceDelay={ENTRANCE_DELAYS[motion3dWeb.id] ?? 0.34}
                  kineticGroupId={kineticGroupId}
                  reducedMotion={reducedMotion}
                  onActivate={() => setActiveRoomId(motion3dWeb.id)}
                  onOpenService={onOpenService}
                />
                <FloorplanDoor
                  direction="right"
                  targetActive={activeRoomId === motion3dWeb.id}
                  connectedActive={
                    activeRoomId === saasSystems.id ||
                    activeRoomId === motion3dWeb.id
                  }
                  restBgVar="var(--a3-bg)"
                  arcDelay={0.46}
                  reducedMotion={reducedMotion}
                  className="bottom-[14%] left-[-2px]"
                />
              </div>

              <div className="relative min-h-0">
                <FloorplanRoom
                  item={gameInteractive}
                  isActive={activeRoomId === gameInteractive.id}
                  entranceDelay={ENTRANCE_DELAYS[gameInteractive.id] ?? 0.38}
                  kineticGroupId={kineticGroupId}
                  reducedMotion={reducedMotion}
                  onActivate={() => setActiveRoomId(gameInteractive.id)}
                  onOpenService={onOpenService}
                />
                <FloorplanDoor
                  direction="down"
                  targetActive={activeRoomId === gameInteractive.id}
                  connectedActive={
                    activeRoomId === motion3dWeb.id ||
                    activeRoomId === gameInteractive.id
                  }
                  restBgVar="var(--a3-bg)"
                  arcDelay={0.5}
                  reducedMotion={reducedMotion}
                  className="right-[14%] top-[-1px]"
                />
              </div>
            </div>
          </div>
        </LayoutGroup>

        {/* Flush Drafting Status Strip */}
        <div className="flex min-h-[48px] items-center justify-between gap-6 border-x-2 border-b-2 border-[var(--a3-ink)] bg-[var(--a3-bg)] px-5 py-3 text-xs">
          <AnimatePresence mode="wait">
            {activeRoom ? (
              <motion.div
                key={activeRoom.id}
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.16,
                  ease: STUDIO_EASE,
                }}
                className="flex w-full items-center justify-between gap-6"
              >
                <div className="flex items-center gap-4">
                  <span className="font-medium text-[var(--a3-ink)] tabular-nums">
                    Wing {SERVICE_DETAILS[activeRoom.id]?.wingIndex} /{" "}
                    {activeRoom.index} {activeRoom.title}
                  </span>
                  <span className="text-[var(--a3-soft)]">
                    Open doors to: {activeConnectedTitles.join(", ")}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[var(--a3-ink)]">
                  <span>Click room to explore</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="kinetic-idle"
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.16,
                  ease: STUDIO_EASE,
                }}
                className="flex w-full items-center justify-between gap-6"
              >
                <span className="text-[var(--a3-soft)]">
                  Hover any room to trace connected disciplines across open
                  doors.
                </span>
                <span className="shrink-0 text-[var(--a3-mute)] tabular-nums">
                  07 rooms / 06 doorways
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Mobile & Tablet Stacked Blueprint Wings */}
      <section
        aria-label="Studio floorplan wings"
        className="flex flex-col gap-10 lg:hidden"
      >
        {mobileWings.map((wing, wingIdx) => (
          <div key={wing.id} className="flex flex-col gap-3">
            <DimensionCaliper
              label={wing.label}
              count={wing.count}
              highlighted={false}
              delay={wingIdx * 0.08}
              reducedMotion={reducedMotion}
            />
            <div className={`border-2 border-[var(--a3-ink)] ${wing.bg}`}>
              {wing.items.map((item, idx) => {
                const isOpen = mobileOpenRoomId === item.id;
                const shortDesc =
                  ROOM_DESCRIPTIONS[item.id] ?? item.description;
                return (
                  <div
                    key={item.id}
                    className={`relative overflow-hidden ${
                      idx > 0 ? "border-t border-[var(--a3-ink)]/65" : ""
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-[var(--a3-ink)] transition-opacity duration-300 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setMobileOpenRoomId((prev) =>
                          prev === item.id ? null : item.id
                        )
                      }
                      className="relative z-10 flex w-full cursor-pointer items-start justify-between gap-4 border-0 bg-transparent p-6 text-left focus-visible:outline-offset-[-3px]"
                    >
                      <div className="flex flex-col">
                        <span
                          className={`text-xs tabular-nums transition-colors duration-300 ${
                            isOpen
                              ? "text-[var(--a3-on-ink)]/60"
                              : "text-[var(--a3-mute)]"
                          }`}
                        >
                          {item.index}
                        </span>
                        <h2
                          className={`m-0 mt-2 font-display text-2xl font-normal leading-[1.08] tracking-[-0.025em] transition-colors duration-300 ${
                            isOpen
                              ? "text-[var(--a3-on-ink)]"
                              : "text-[var(--a3-ink)]"
                          }`}
                        >
                          {item.title}
                        </h2>
                        <p
                          className={`m-0 mt-1.5 max-w-sm text-sm leading-[1.55] transition-colors duration-300 ${
                            isOpen
                              ? "text-[var(--a3-on-ink)]/75"
                              : "text-[var(--a3-soft)]"
                          }`}
                        >
                          {shortDesc}
                        </p>
                      </div>
                      <span
                        className={`mt-1 shrink-0 transition-colors duration-300 ${
                          isOpen
                            ? "text-[var(--a3-on-ink)]"
                            : "text-[var(--a3-mute)]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus aria-hidden="true" className="size-4" />
                        ) : (
                          <Plus aria-hidden="true" className="size-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reducedMotion ? 0.01 : 0.28,
                            ease: STUDIO_EASE,
                          }}
                          className="relative z-10 overflow-hidden"
                        >
                          <div className="flex flex-col items-start gap-4 px-6 pb-6">
                            <ul className="m-0 list-none space-y-1 p-0 text-xs text-[var(--a3-on-ink)]/78">
                              {item.deliverables.map((deliverable) => (
                                <li key={deliverable}>{deliverable}</li>
                              ))}
                            </ul>
                            <a
                              href={`/services/${item.id}`}
                              onClick={(event) =>
                                handleClientNav(event, item.id, onOpenService)
                              }
                              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--a3-on-ink)]/45 bg-transparent px-4 text-xs font-medium text-[var(--a3-on-ink)] no-underline transition-colors hover:bg-[var(--a3-on-ink)] hover:text-[var(--a3-ink)]"
                            >
                              <span>Explore {item.title}</span>
                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-3.5"
                              />
                            </a>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
