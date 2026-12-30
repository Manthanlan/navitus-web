"use client";

import { useRef } from "react";
import ChemistryBackdrop from "@/components/ChemistryBackdrop";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { gsap, useGSAP } from "@/lib/gsap";
import { completeStorySteps } from "@/lib/completeStorySteps";
import { Droplet, shapes } from "./Droplet";
import styles from "./quality.module.css";

const principles = [
  {
    title: "Commitment to sustainability",
    text: "Environmental responsibility beyond compliance: energy-efficient technology, waste reduction and a smaller ecological footprint.",
  },
  {
    title: "Safety first",
    text: "Safety of processes, people and surroundings, with high standards and regularly updated protocols.",
  },
  {
    title: "Innovating for tomorrow",
    text: "Investment in advanced technology and R&D to anticipate future needs.",
  },
  {
    title: "Supply chain excellence",
    text: "Quality control at every stage from raw material to finished product, aiming for consistency and reliability.",
  },
];

export default function QualityJourney() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = root.current;
    if (!section) return;
    gsap.registerPlugin(MorphSVGPlugin);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (min-height: 680px), " +
      "(prefers-reduced-motion: no-preference) and (min-width: 761px) and (min-height: 590px)",
      () => {
        section.dataset.live = "";
        const find = gsap.utils.selector(section);
        const panels = find("[data-panel]");
        const details = find("[data-detail]");
        const bars = find("[data-bar]");
        const pearls = find("[data-pearl]");
        const core = find("[data-core]");
        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        // Keep each completed shape and its corresponding copy still between transitions.
        gsap.set(panels.slice(1), { opacity: 0, y: 24 });
        gsap.set(pearls, {
          opacity: (i) => i === 4 ? 0 : 1,
          x: (i) => (i % 3 - 1) * (50 + i * 3) + (i === 1 ? -53 : i === 7 ? 48 : 0),
          y: (i) => (Math.floor(i / 3) - 1) * (i % 3 === 1 ? 88 : 35 + i * 4),
          scale: (i) => 0.1 + (i % 4) * 0.06,
          transformOrigin: "center",
        });
        timeline
          .from(find("[data-label]"), { opacity: 0, duration: 0.3 }, 0.5)
          .from(bars, { scaleX: 0, transformOrigin: "left", duration: 0.45, stagger: 1 }, 0.3)
          .to(core, { y: -8, duration: 0.5, yoyo: true, repeat: 7 }, 0);

        principles.forEach((_, i) => {
          const t = i + 0.16;
          timeline
            .to(panels[i], { opacity: 0, y: -24, duration: 0.32 }, t)
            .to(panels[i + 1], { opacity: 1, y: 0, duration: 0.38 }, t + 0.31)
            .to(details[i], { opacity: 0, duration: 0.23 }, t);
          if (i + 1 < shapes.length) {
            timeline
              .to(find("[data-liquid]"), { morphSVG: shapes[i + 1], duration: 0.7 }, t)
              .to(details[i + 1], { opacity: 1, duration: 0.25 }, t + 0.45);
          } else {
            timeline
              .to(core, { scale: 0.15, transformOrigin: "center", opacity: 0, duration: 0.6 }, t)
              .to(pearls, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.65 }, t + 0.07);
          }
        });
        timeline.from(find("[data-air]"), { y: 48, duration: 0.85 }, 2.55);

        const disconnect = completeStorySteps(timeline.scrollTrigger!, principles.length);
        return () => {
          disconnect();
          delete section.dataset.live;
        };
      },
    );
    return () => media.revert();
  }, { scope: root });

  return (
    <div ref={root} className={styles.root}>
      <div className={`${styles.stage} relative isolate`}>
        <ChemistryBackdrop />
        <div className={styles.intro} data-panel="">
          <h1>Our Quality</h1>
          <p>The company presents quality as a promise rather than only a standard.</p>
          <svg aria-hidden="true" viewBox="0 0 20 52" width="20" height="52" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 2v46m-8-8 8 8 8-8" />
          </svg>
        </div>
        <Droplet />
        <div data-label="" className={styles.label} aria-hidden="true">Our Quality</div>
        {principles.map(({ title, text }, i) => (
          <article key={title} data-panel="">
            <div className={styles.index} aria-hidden="true">
              <span>0{i + 1}</span> 04
            </div>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
        <div data-label="" className={styles.track} aria-hidden="true">
          {principles.map(({ title }) => <i key={title}><b data-bar="" /></i>)}
          <svg width="22" height="24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M11 1v21m-7-7 7 7 7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

