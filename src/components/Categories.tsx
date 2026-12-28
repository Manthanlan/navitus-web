"use client";

import { useRef } from "react";
import { CategoryIcon } from "@/components/icons";
import { categories } from "@/content/pages";
import { gsap, useGSAP } from "@/lib/gsap";


export default function Categories() {
  const root = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-category-card]", root.current);
        const events = new AbortController();
        cards.forEach((card) => {
          const icon = card.querySelector("svg")!;
          const pieces = icon.querySelectorAll("path,circle");
          const effect = gsap.timeline({ paused: true, defaults: {
            immediateRender: false, duration: .4, ease: "power2.out", transformOrigin: "center",
          } });
          switch (card.dataset.categoryCard) {
            case "agro":
              effect.from(icon, { scale: .48, rotation: -22, transformOrigin: "bottom left" });
              break;
            case "pharma":
              effect.from(pieces, { x: (i: number) => i ? -3 : 3, y: (i: number) => i ? 3 : -3, opacity: 0 });
              break;
            case "paints":
              effect.from(icon, { y: -6, scaleY: .6 }).from(pieces[1], { scale: 0 }, .15);
              break;
            case "dyes":
              effect.from(icon.querySelectorAll("circle"), { scale: 0, stagger: .06 });
              break;
            case "textile":
              effect.from(pieces, { scaleX: .1, transformOrigin: "left", stagger: .06 });
              break;
            case "construction":
              effect.from(pieces, { y: -5, opacity: 0, stagger: .06 });
          }
          card.addEventListener("pointerenter", () => effect.restart(), { signal: events.signal });
        });
        return () => events.abort();
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <ul ref={root} aria-label="Product categories" className="mx-auto mt-16 grid max-w-[69rem] gap-x-8 text-left sm:grid-cols-2 lg:grid-cols-3">
      {categories.map(({ icon, label }) => (
        <li key={icon} data-category-card={icon}
          className="flex items-center gap-5 border-t border-beige/35 px-1 py-5 sm:py-6">
          <CategoryIcon name={icon} className="size-10 shrink-0 overflow-visible text-brand" />
          <h3 className="text-lg font-semibold lg:text-xl">{label}</h3>
        </li>
      ))}
    </ul>
  );
}
