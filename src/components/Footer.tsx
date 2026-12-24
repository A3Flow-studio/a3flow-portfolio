import { useRef } from "react";
import { clamp, damp, useIntersectionRaf, useReducedMotion } from "../lib/motion";
import { CONTAINER_X, FONT_DISPLAY, MUTED_TEXT } from "../styles/strataTokens";

interface FooterProps {
  brand: string;
  note?: string;
}

export function Footer({ brand, note }: FooterProps) {
  const reducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useIntersectionRaf(
    footerRef,
    (_elapsed, dt) => {
      const footer = footerRef.current;
      const wordmark = wordmarkRef.current;
      if (!footer || !wordmark) return;

      const rect = footer.getBoundingClientRect();
      const target = clamp((window.innerHeight - rect.top) / rect.height);
      progressRef.current = damp(progressRef.current, target, 7, dt);
      wordmark.style.transform = `rotateX(${(1 - progressRef.current) * 78}deg)`;
    },
    !reducedMotion,
  );

  return (
    <footer
      ref={footerRef}
      className="relative z-[1] overflow-clip border-t border-solid border-[color:var(--st-line)] pt-6"
    >
      <div className={`flex flex-col justify-between gap-2 sm:flex-row ${CONTAINER_X}`}>
        <p className={`m-0 ${MUTED_TEXT}`}>
          © {new Date().getFullYear()} {brand}
        </p>
        {note && <p className={`m-0 ${MUTED_TEXT}`}>{note}</p>}
      </div>

      <div
        aria-hidden="true"
        className={`mt-8 select-none pb-6 [perspective:900px] sm:pb-8 ${CONTAINER_X}`}
      >
        <div
          ref={wordmarkRef}
          className={`origin-bottom text-center text-[27vw] font-semibold leading-[0.8] tracking-[-0.055em] text-[color:var(--st-ink)] ${FONT_DISPLAY}`}
        >
          {brand}
        </div>
      </div>
    </footer>
  );
}
