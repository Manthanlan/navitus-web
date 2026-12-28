"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type CountUpProps = {
  value: number;
  suffix?: string;
  /** Seconds. */
  duration?: number;
  className?: string;
};

/**
 * Counts from 0 to `value` when scrolled into view.
 *
 * The server HTML (and the no-JS / reduced-motion state) shows the final
 * number, so the figure is always readable. Counting only starts for users
 * who have not asked for reduced motion. Only text content changes — no
 * layout-affecting properties are animated.
 */
export default function CountUp({
  value,
  suffix = "",
  duration = 1.5,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const finalText = `${value}${suffix}`;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const liquid = el.parentElement!.querySelector<SVGPathElement>("[data-level]")!;
        const counter = { n: 0 };
        gsap.set(liquid, { scaleY: 0, transformOrigin: "center bottom" });
        el.textContent = `0${suffix}`;

        gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }).to(liquid, { scaleY: 1, duration, ease: "power2.out" }, 0).to(counter, {
          n: value, duration, ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.round(counter.n)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = finalText;
          },
        }, 0);
        return () => { el.textContent = finalText; };
      });

      return () => {
        mm.revert();
        el.textContent = finalText;
      };
    },
    { scope: ref },
  );

  return (
    <span className="inline-flex items-center gap-2 lg:gap-5 tabular-nums">
      <svg aria-hidden="true" viewBox="0 0 36 72" className="h-16 w-8 lg:h-20 lg:w-10" fill="none">
        <path d="M6 3h24M9 3v55q0 5 5 5h8q5 0 5-5V3M18 63v6m-12 0h24" stroke="var(--beige)" strokeWidth="2" strokeLinecap="round"/>
        <path data-level d="M11 15q3-2 7 0t7 0v43q0 3-3 3h-8q-3 0-3-3Z" fill="var(--brand)"/>
        <path d="M9 11h8m-8 7h4m-4 7h8m-8 7h4m-4 7h8m-8 7h4m-4 7h8" stroke="white" strokeWidth="1.5"/>
      </svg>
      <span className="sr-only">{value}{suffix}</span>
      <span aria-hidden="true" ref={ref} className={className}>{value}{suffix}</span>
    </span>
  );
}
