import { type PointerEvent, type ReactNode, useCallback, useEffect, useRef } from "react";
import { damp } from "../lib/motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = "" }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const stateRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    lastTime: 0,
  });

  const animate = useCallback(function step(now: number) {
    const s = stateRef.current;
    const dt = Math.min((now - s.lastTime) / 1000, 0.05);
    s.lastTime = now;

    s.x = damp(s.x, s.targetX, 11, dt);
    s.y = damp(s.y, s.targetY, 11, dt);

    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1100px) rotateX(${-s.y * 6}deg) rotateY(${s.x * 7}deg)`;
    }

    const done =
      Math.abs(s.x - s.targetX) + Math.abs(s.y - s.targetY) < 0.001;
    rafRef.current = done ? 0 : requestAnimationFrame(step);
  }, []);

  const startLoop = () => {
    if (!rafRef.current) {
      stateRef.current.lastTime = performance.now();
      rafRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;

    stateRef.current.targetX = nx * 2 - 1;
    stateRef.current.targetY = ny * 2 - 1;

    if (glowRef.current) {
      glowRef.current.style.setProperty("--st-gx", `${nx * 100}%`);
      glowRef.current.style.setProperty("--st-gy", `${ny * 100}%`);
      glowRef.current.style.opacity = "1";
    }

    startLoop();
  };

  const handlePointerLeave = () => {
    stateRef.current.targetX = 0;
    stateRef.current.targetY = 0;
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
    startLoop();
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [background-image:radial-gradient(26rem_circle_at_var(--st-gx,50%)_var(--st-gy,0%),rgb(var(--st-slab)/0.1),transparent_70%)]"
      />
      {children}
    </div>
  );
}
