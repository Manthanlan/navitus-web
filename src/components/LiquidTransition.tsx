"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { drawReaction, smooth } from "@/lib/drawReaction";

export default function LiquidTransition() {
  const surface = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const canvas = surface.current!;
    const ctx = canvas.getContext("2d");
    const welcome = canvas.closest("#welcome");
    const hero = canvas.closest("main")?.querySelector(".hero");
    if (!ctx || !welcome || !hero) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const state = { progress: 0 };
      const render = () => {
        const p = state.progress;
        canvas.hidden = p <= 0 || p >= 1;
        if (!canvas.hidden) drawReaction(ctx, p);
      };
      const resize = () => {
        const scale = Math.min(2, window.devicePixelRatio);
        canvas.width = Math.round(document.documentElement.clientWidth * scale);
        canvas.height = Math.round(window.innerHeight * scale);
        render();
      };
      resize();

      // One reversible timeline keeps the text, liquid and splash on the same frame.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: welcome,
          start: "top bottom",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: resize,
        },
      });
      const copy = welcome.querySelector(".wrap");
      const height = () => window.innerHeight;
      const cards = welcome.querySelectorAll("[data-category-card]");
      tl.set(cards, { opacity: 0, y: 20 }, 0)
        .to(state, { progress: 1, duration: 1, ease: "none", onUpdate: render }, 0)
        .to(hero.querySelector(".wrap"), {
          y: () => height() * .68 * .34, duration: .34, ease: "none",
        }, 0)
        .to(hero.querySelector(".wrap"), { opacity: 0, duration: .255, ease: smooth }, .085)
        .to(hero.querySelector("[data-hero-details]"), { opacity: 0, duration: .15, ease: smooth }, .09)
        .to(hero.querySelector(".scroll-arrow"), { opacity: 0, duration: .11, ease: smooth }, 0)
        // Leave the next section in normal flow until the hero controls are clear.
        .fromTo(copy, { y: 0 }, { y: () => -.43 * height(), duration: .21 }, .36)
        .to(copy, { y: 0, duration: .43, ease: "none" }, .57)
        .fromTo(welcome.querySelectorAll("h2, .contact"),
          { opacity: 0, y: 55 }, { opacity: 1, y: 0, duration: .24, ease: smooth }, .57)
        .to(cards, { opacity: 1, y: 0, stagger: .026, duration: .13, ease: smooth }, .73);

      return () => { canvas.hidden = true; };
    });
    return () => media.revert();
  }, { scope: surface });

  return <canvas ref={surface} hidden aria-hidden="true" className="liquid earth-gradient" />;
}
