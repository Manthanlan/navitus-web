"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { drawReaction, smooth } from "@/lib/drawReaction";
import { createHeroScene } from "@/lib/heroScene";

// Move the viewport and let the existing scrubbed timeline draw the wave.
// Only the gap between the hero and Welcome gets an automatic destination.
function autoCompleteWave(trigger: ScrollTrigger, hero: Element) {
  const events = new AbortController();
  const { signal } = events;
  let travel: gsap.core.Tween | undefined;
  let previous = window.scrollY;

  const finish = (down: boolean) => {
    if (travel || trigger.end <= trigger.start) return;
    const position = {
      progress: (window.scrollY - trigger.start) / (trigger.end - trigger.start),
    };
    const target = down ? 1 : 0;
    travel = gsap.to(position, {
      progress: target,
      duration: 1.7 * Math.abs(target - position.progress),
      ease: (t: number) => .4 * t + .6 * smooth(t),
      onUpdate: () => {
        const top = trigger.start + (trigger.end - trigger.start) * position.progress;
        window.scrollTo({ top: Math.round(top), behavior: "instant" });
        ScrollTrigger.update();
      },
      onComplete: () => {
        previous = window.scrollY;
        travel = undefined;
      },
    });
  };

  // A logo click takes precedence over an in-flight trip to Welcome.
  const logo = document.querySelector<HTMLAnchorElement>('header a[href="/#hero"]');
  logo?.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    travel?.kill();
    travel = undefined;
    previous = 0;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, { signal });

  const arrow = hero.querySelector(".scroll-arrow");
  arrow?.addEventListener("click", (event) => {
    if (event instanceof MouseEvent && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    finish(true);
  }, { signal });

  window.addEventListener("wheel", (event) => {
    if (event.ctrlKey || event.defaultPrevented || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    if (event.target instanceof Element && event.target.closest("#mobile-menu, #about-menu")) return;
    const down = event.deltaY > 0;
    const boundary = down ? trigger.start : trigger.end;
    // Catch a wheel step that would otherwise jump past the top of Welcome.
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    const gap = window.scrollY - boundary;
    const crossing = !down && gap > 0 && gap <= Math.min(-event.deltaY * unit, innerHeight * .25);
    if (!travel && Math.abs(gap) > 1 && !crossing) return;
    if (event.cancelable) event.preventDefault();
    finish(down);
  }, { signal, passive: false });

  // Touch, keyboard, scrollbar and trackpad input can enter the wave mid-frame.
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const delta = y - previous;
    previous = y;
    if (y < trigger.start - 1 || y > trigger.end + 1) {
      travel?.kill();
      travel = undefined;
    } else if (delta && y > trigger.start + .5 && y < trigger.end - .5) {
      finish(delta > 0);
    }
  }, { signal, passive: true });

  return () => {
    events.abort();
    travel?.kill();
  };
}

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
      const scene = createHeroScene(ctx);
      let width = 0;
      let height = 0;
      let elapsed = 0;
      let lastFrame = 0;
      let running = false;
      const render = () => {
        const p = state.progress;
        if (canvas.hidden !== (p >= 1)) canvas.hidden = p >= 1;
        if (canvas.hidden) return;
        ctx.resetTransform();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (p < .78) scene(elapsed, p, width, height);
        if (p > 0) drawReaction(ctx, p);
      };
      const tick = (time: number) => {
        if (time - lastFrame < 1 / 30 - .002) return;
        elapsed += Math.min(time - lastFrame, .06);
        lastFrame = time;
        render();
      };
      const sync = () => {
        // Throttle only idle molecules. During travel the timeline owns every frame.
        const active = !document.hidden && state.progress === 0;
        if (active !== running) {
          running = active;
          if (active) gsap.ticker.add(tick);
          else gsap.ticker.remove(tick);
        }
        if (!document.hidden) {
          const now = gsap.ticker.time;
          elapsed += Math.min(now - lastFrame, .06);
          lastFrame = now;
          render();
        }
      };
      document.addEventListener("visibilitychange", sync);
      const resize = () => {
        width = document.documentElement.clientWidth;
        height = window.innerHeight;
        const scale = Math.min(2, window.devicePixelRatio, Math.sqrt(3000000 / (width * height)));
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        render();
      };
      resize();
      sync();

      // One reversible timeline keeps the text, liquid and splash on the same frame.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: welcome,
          start: "clamp(top bottom)",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: resize,
        },
      });
      const copy = welcome.querySelector(".wrap");
      const cards = welcome.querySelectorAll("[data-category-card]");
      tl.set(cards, { opacity: 0, y: 20 }, 0)
        .to(state, { progress: 1, duration: 1, ease: "none", onUpdate: sync }, 0)
        .to(hero.querySelector(".wrap"), {
          y: () => window.innerHeight * .68 * .34, duration: .34, ease: "none",
        }, 0)
        .to(hero.querySelector(".wrap"), { opacity: 0, duration: .255, ease: smooth }, .085)
        .to(hero.querySelector("[data-hero-details]"), { opacity: 0, duration: .15, ease: smooth }, .09)
        .to(hero.querySelector(".scroll-arrow"), { opacity: 0, duration: .11, ease: smooth }, 0)
        // Leave the next section in normal flow until the hero controls are clear.
        .fromTo(copy, { y: 0 }, { y: () => -.30 * window.innerHeight, duration: .21 }, .36)
        .to(copy, { y: 0, duration: .43, ease: "none" }, .57)
        .fromTo(welcome.querySelectorAll("h2, .contact"),
          { opacity: 0, y: 55 }, { opacity: 1, y: 0, duration: .24, ease: smooth }, .57)
        .to(cards, { opacity: 1, y: 0, stagger: { amount: .10 }, duration: .17, ease: smooth }, .73);

      const disconnect = autoCompleteWave(tl.scrollTrigger!, hero);
      return () => {
        disconnect();
        gsap.ticker.remove(tick);
        document.removeEventListener("visibilitychange", sync);
        canvas.hidden = true;
      };
    });
    return () => media.revert();
  }, { scope: surface });

  return <canvas ref={surface} hidden aria-hidden="true" className="liquid earth-gradient" />;
}
