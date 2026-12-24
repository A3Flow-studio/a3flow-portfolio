import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { clamp, damp, useIntersectionRaf, useReducedMotion } from "../lib/motion";
import { EASE_OUT_EXPO } from "../styles/strataTokens";

const SLAB_COUNT = 24;

interface StrataSculptureProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function StrataSculpture({ sectionRef }: StrataSculptureProps) {
  const reducedMotion = useReducedMotion();
  const focusRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const slabsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sheensRef = useRef<(HTMLDivElement | null)[]>([]);
  const [ready, setReady] = useState(false);

  const stateRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    targetX: 0,
    targetY: 0,
    scroll: 0,
  });

  const renderFrame = useCallback(
    (elapsedSeconds: number, dt: number) => {
      const focusEl = focusRef.current;
      const stackEl = stackRef.current;
      const sectionEl = sectionRef.current;
      if (!focusEl || !stackEl || !sectionEl) return;

      const s = stateRef.current;
      const stiffness = 34;
      const damping = 8;
      s.vx += (s.targetX - s.x) * stiffness * dt - s.vx * damping * dt;
      s.vy += (s.targetY - s.y) * stiffness * dt - s.vy * damping * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      const rect = sectionEl.getBoundingClientRect();
      const targetScroll = clamp(-rect.top / Math.max(rect.height, 1));
      s.scroll = damp(s.scroll, targetScroll, 7, dt);

      const width = focusEl.clientWidth;
      const depth = width * 0.62;
      const rotZ = elapsedSeconds * 5 + s.x * 26 + s.scroll * 110;
      const rotX = 64 - s.y * 12 - s.scroll * 34;

      stackEl.style.transform = `rotateX(${rotX}deg) rotateZ(${rotZ}deg)`;
      focusEl.style.opacity = String(clamp(1.15 - s.scroll * 1.5));

      const twist =
        150 + Math.sin(elapsedSeconds * 0.35) * 26 + s.x * 70 - s.scroll * 120;

      for (let i = 0; i < SLAB_COUNT; i += 1) {
        const slab = slabsRef.current[i];
        const sheen = sheensRef.current[i];
        if (!slab || !sheen) continue;

        const t = i / (SLAB_COUNT - 1) - 0.5;
        const wobble = Math.sin(elapsedSeconds * 0.7 + i * 0.32) * width * 0.006;
        const z = t * depth * (1 + s.scroll * 2.2) + wobble;
        const rz = t * twist;
        const scale = 0.62 + 0.38 * Math.pow(Math.abs(t) * 2, 1.6);

        slab.style.transform = `translateZ(${z}px) rotateZ(${rz}deg) scale(${scale})`;

        const angleRad = ((rotZ + rz + 40) * Math.PI) / 180;
        sheen.style.opacity = String(
          0.12 + 0.88 * Math.pow(Math.max(0, Math.cos(angleRad)), 3),
        );
      }
    },
    [sectionRef],
  );

  useIntersectionRaf(sectionRef, renderFrame, !reducedMotion);

  useEffect(() => {
    renderFrame(4, 0);
    setReady(true);
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        stateRef.current.targetX = (event.clientX / window.innerWidth) * 2 - 1;
        stateRef.current.targetY = (event.clientY / window.innerHeight) * 2 - 1;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [renderFrame, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      data-ready={ready}
      className={`pointer-events-none absolute left-1/2 top-[5svh] w-[min(84vw,44svh,560px)] -translate-x-1/2 transition-opacity duration-[1400ms] ${EASE_OUT_EXPO} data-[ready=false]:opacity-0 lg:left-auto lg:right-[-2%] lg:top-[6%] lg:w-[min(45vw,84svh,760px)] lg:translate-x-0`}
    >
      <div
        ref={focusRef}
        data-strata-focus={true}
        className="relative aspect-square w-full [perspective:1500px]"
      >
        <div
          ref={stackRef}
          className="absolute inset-[12%] [transform-style:preserve-3d]"
        >
          {Array.from({ length: SLAB_COUNT }, (_, index) => (
            <div
              key={index}
              ref={(node) => {
                slabsRef.current[index] = node;
              }}
              className="absolute inset-0 overflow-hidden rounded-[18%] border border-solid border-[color:rgb(var(--st-slab)/0.2)] [background-image:linear-gradient(140deg,rgb(var(--st-slab)/0.1),rgb(var(--st-slab)/0.015)_62%)] will-change-transform"
            >
              <div
                ref={(node) => {
                  sheensRef.current[index] = node;
                }}
                className="absolute inset-0 opacity-0 [background-image:linear-gradient(115deg,rgb(var(--st-slab)/0.42),rgb(var(--st-slab)/0)_58%)]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
