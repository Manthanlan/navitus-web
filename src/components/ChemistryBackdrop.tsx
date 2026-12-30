"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { createHeroScene } from "@/lib/heroScene";

export default function ChemistryBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const bounds = canvas?.parentElement;
    if (!canvas || !ctx || !bounds) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scene = createHeroScene(ctx, "content");
      let visible = false;
      let previous = 0;
      let elapsed = 0;
      let width = 0;
      let height = 0;

      const draw = (time: number) => {
        if (!width || !height || time - previous < 1 / 30 - .002) return;
        elapsed += Math.min(time - previous, .06);
        previous = time;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        scene(elapsed, 0, width, height);
      };

      // Only paint while the light part of Home is on screen.
      const sync = () => {
        if (visible && !document.hidden) gsap.ticker.add(draw);
        else gsap.ticker.remove(draw);
      };
      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      const resize = new ResizeObserver(([entry]) => {
        ({ width, height } = entry.contentRect);
        if (!width || !height) return;
        const scale = Math.min(2, window.devicePixelRatio, Math.sqrt(3000000 / (width * height)));
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
      });
      resize.observe(canvas);
      visibility.observe(bounds);
      document.addEventListener("visibilitychange", sync);
      return () => {
        visibility.disconnect();
        resize.disconnect();
        document.removeEventListener("visibilitychange", sync);
        gsap.ticker.remove(draw);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      };
    });
    return () => media.revert();
  }, { scope: ref });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
      <canvas ref={ref} className="sticky top-0 h-lvh w-full" />
    </div>
  );
}
