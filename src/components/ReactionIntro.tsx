import Image from "next/image";
import type { gsap } from "gsap";
import { core, droplets } from "./navitus-mark";

const bubbles = [[100, 115], [124, 127], [149, 108], [178, 138], [201, 124]];

export function playReaction(tl: gsap.core.Timeline, layer: HTMLElement) {
  const lockup = layer.querySelector<HTMLElement>("[data-lockup]")!;
  const destination = document.querySelector<HTMLImageElement>("[data-header-logo]");
  const ease = "power2.inOut";

  // Keep the animated symbol in the same coordinate system as the final artwork.
  tl.set(layer, { display: "grid", opacity: 1 }, 0)
    .set(lockup, { x: 0, y: 0, scale: 1 }, 0)
    .fromTo("[data-symbol]", { svgOrigin: "150 103", x: 277, scale: 1.55, opacity: 0 },
      { opacity: 1, duration: .2 }, 0)
    .fromTo("[data-orange]", { x: -100, y: 177 }, { x: 90, y: 12, duration: 1.05, ease }, .03)
    .fromTo("[data-ink]", { x: 85, y: 185 }, { x: -96, y: 84, duration: .85, ease }, .05)
    .to("[data-ink]", { opacity: 0, duration: .35 }, .85)
    .fromTo("[data-bubble]", { opacity: 0, y: 18 },
      { opacity: .95, y: -6, duration: .32, stagger: .055 }, .38)
    .to("[data-bubble]", { opacity: 0, y: -55, duration: .37, stagger: .055 }, .73)
    .fromTo("[data-satellite]", { scale: .12, opacity: 0, svgOrigin: "150 103" },
      { scale: 1, opacity: 1, duration: .46, stagger: .055 }, .46)
    .to("[data-symbol]", { x: 0, scale: 1, duration: .56, ease }, 1.28)
    .fromTo("[data-brand]", { opacity: 0 }, { opacity: 1, duration: .32 }, 1.68)
    .to("[data-symbol]", { opacity: 0, duration: .12 }, 1.98);

  // Measure at the handoff, including after a resize or a history restore.
  if (destination) {
    tl.set(destination, { opacity: 0 }, 0)
      .to(lockup, {
      x: () => destination.getBoundingClientRect().left + destination.offsetWidth / 2 - layer.clientWidth / 2,
      y: () => destination.getBoundingClientRect().top + destination.offsetHeight / 2 - layer.clientHeight / 2,
      scale: () => destination.offsetWidth / lockup.offsetWidth,
      duration: .68, ease,
      }, 2.16)
      .set(destination, { opacity: 1 }, 2.84);
  }
  tl.to("[data-backdrop]", { opacity: 0, duration: .48, ease }, 2.36)
    .to(lockup, { opacity: 0, duration: .13 }, 2.84)
    .set(layer, { display: "none" }, 2.98);
  return 2.5;
}

export default function ReactionIntro() {
  return (
    <div data-intro data-pending="" aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[110] hidden place-items-center">
      <div data-backdrop className="earth-gradient absolute inset-0" />
      <div data-lockup className="relative w-[min(81vw,110svh,36rem)]">
        <svg viewBox="-2 -2 858 211" className="block w-full overflow-visible">
          <defs>
            <clipPath id="navitus-core"><path d={core} /></clipPath>
          </defs>
          <g data-symbol fill="#ef710c">
            <path d={core} fill="#f5f5f5" fillOpacity=".55" stroke="#ef710c" />
            <g clipPath="url(#navitus-core)">
              <path data-orange d="M-180 0Q-120 -39 -60 0T60 0T180 0T300 0T420 0V225H-180Z" />
              <path data-ink fill="var(--ink)" d="M-180 0Q-105 40 -30 0T120 0T270 0T420 0V225H-180Z" />
              {bubbles.map(([cx, cy], i) => (
                <circle data-bubble key={cx} cx={cx} cy={cy} r={3 + i % 3} fill="none" stroke="white" />
              ))}
            </g>
            {droplets.map((path) => <path data-satellite key={path} d={path} />)}
          </g>
        </svg>
        <Image data-brand src="/images/navitus.svg" width={858} height={211}
          alt="" loading="eager" unoptimized className="absolute inset-0 h-auto w-full" />
      </div>
    </div>
  );
}
