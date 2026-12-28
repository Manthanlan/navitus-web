"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Vertical offset in px. Kept between 12 and 24 so the motion stays calm. */
  y?: number;
  /** Seconds. */
  duration?: number;
  /** Seconds to wait after the element enters the viewport. */
  delay?: number;
};

/**
 * Fade + rise on scroll (transform + opacity only).
 *
 * Content is rendered visible in the server HTML, so it stays readable
 * without JavaScript. When `prefers-reduced-motion: reduce` is set, no tween
 * is created at all and the content simply stays in place.
 */
export default function Reveal({
  children,
  className,
  y = 20,
  duration = 0.5,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el, {
          y,
          opacity: 0,
          duration,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
