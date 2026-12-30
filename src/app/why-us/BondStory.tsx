"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { completeStorySteps } from "@/lib/completeStorySteps";
import styles from "./why.module.css";

export default function BondStory({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = root.current;
    if (!section) return;

    // Keep the static reading order when the sticky scene would be too short.
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (min-height: 690px), " +
      "(prefers-reduced-motion: no-preference) and (min-width: 741px) and (min-height: 610px)",
      () => {
        section.dataset.live = "";
        const articles = section.querySelectorAll("article");
        const bars = section.querySelectorAll("b");
        const timeline = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        // One timeline unit per bond, with a pause at each completed step.
        for (let i = 1; i < articles.length; i++) {
          const t = i - 1 + 0.18;
          const part = `[data-part="${i}"]`;
          const rods = section.querySelectorAll(part + " [data-rod]");
          const atoms = section.querySelectorAll(part + " [data-atom]");
          timeline
            .to(articles[i - 1], { y: -30, opacity: 0, duration: 0.28, ease: "power1.in" }, t)
            .from(rods, { scaleX: 0, transformOrigin: "left center", duration: 0.49 }, t)
            .from(atoms, { scale: 0.15, opacity: 0, transformOrigin: "center", duration: 0.42 }, t + 0.16)
            .from(articles[i], { y: 32, opacity: 0, duration: 0.46 }, t + 0.28)
            .from(bars[i], { scaleX: 0, transformOrigin: "left", duration: 0.61 }, t);
        }
        timeline.to(section.querySelector("." + styles.model), {
          rotation: 8,
          transformOrigin: "center",
          duration: articles.length - 1,
          ease: "none",
        }, 0);

        const disconnect = completeStorySteps(timeline.scrollTrigger!, articles.length - 1);
        return () => {
          disconnect();
          delete section.dataset.live;
        };
      },
    );
    return () => media.revert();
  }, { scope: root });

  return <div ref={root} className={styles.root}>{children}</div>;
}
