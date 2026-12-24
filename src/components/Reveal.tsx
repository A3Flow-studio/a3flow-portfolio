import { type ReactNode, useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO } from "../styles/strataTokens";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (immediate) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      data-in={shown}
      style={{ transitionDelay: `${delay}ms` }}
      className={`origin-[50%_100%] transition-[opacity,transform] duration-[900ms] ${EASE_OUT_EXPO} data-[in=false]:opacity-0 data-[in=false]:[transform:perspective(900px)_translateY(28px)_rotateX(16deg)] motion-reduce:duration-300 motion-reduce:data-[in=false]:[transform:none] ${className}`}
    >
      {children}
    </div>
  );
}
