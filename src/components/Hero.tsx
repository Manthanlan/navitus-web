"use client";

import ReactionIntro, { playReaction } from "./ReactionIntro";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { home } from "@/content/pages";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const host = root.current!;
    const introLayer = host.querySelector<HTMLElement>("[data-intro]")!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const showIntro = window.scrollY < 8 && !location.hash;
      const sequence = gsap.timeline({ defaults: { ease: "power2.out" } });
      const start = showIntro ? playReaction(sequence, introLayer) : 0;
      sequence
        .from("[data-copy]", { opacity: 0, y: 18, duration: .5, stagger: .065 }, start)
        .from("[data-bond]", { scaleX: 0, transformOrigin: "left center", duration: .45, stagger: .09 }, start)
        .from("[data-atom]", { scale: 0, opacity: 0, transformOrigin: "center", duration: .4, stagger: .09 }, start);

      const events = new AbortController();
      const skip = (event: Event) => {
        if (event instanceof KeyboardEvent && event.key === "F5") return;
        if (sequence.progress() >= 1) return;
        sequence.progress(1);
      };
      if (showIntro) {
        // Browser history can restore the page without remounting the hero.
        window.addEventListener("pageshow", event => {
          if (event.persisted && window.scrollY < 8 && !location.hash) {
            sequence.restart();
          }
        }, { signal: events.signal });
        for (const name of ["keydown", "pointerdown", "wheel", "touchmove"]) {
          window.addEventListener(name, skip, { passive: true, signal: events.signal });
        }
      }
      return () => events.abort();
    });
    // Hand the first paint over to GSAP, including when motion is disabled.
    introLayer.removeAttribute("data-pending");
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root}>
      <ReactionIntro />
      <section id="hero" className="hero earth-gradient">
        <div className="wrap">
          <svg aria-hidden="true" width="76" height="26" viewBox="0 0 76 26" className="mx-auto mb-10 text-brand">
            <path data-bond d="M4 19 26 7 49 20 72 7" stroke="currentColor" strokeWidth="2" fill="none" />
            {[4, 26, 49, 72].map((x,i) => (
              <circle key={x} data-atom cx={x} cy={i % 2 ? 7 : 19} r={i % 2 ? 4 : 3}
                stroke="currentColor" strokeWidth="2" fill={i === 1 || i === 2 ? "var(--beige)" : "currentColor"} />
            ))}
          </svg>
          <h1 data-copy className="mx-auto font-semibold leading-[1.12] tracking-[-.04em]">
            {home.hero.title.slice(0,-1)}<span className="text-brand">.</span>
          </h1>
          <div data-hero-details>
          <p data-copy className="mx-auto mt-7 max-w-[31rem] text-pretty text-slate sm:text-[1.0625rem]">
            {home.hero.subtitle}
          </p>
          <div data-copy className="mt-8">
            <Link href={home.hero.ctaHref} className="contact bg-ink text-surface">
              {home.hero.cta}
              <ArrowRightIcon className="size-5 -rotate-45" />
            </Link>
          </div>
          </div>
        </div>
        <a href="#welcome" aria-label="Scroll to welcome" className="scroll-arrow grid size-12 place-items-center">
          <ArrowRightIcon className="size-7 rotate-90" />
        </a>
      </section>
    </div>
  );
}
