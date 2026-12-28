import Image from "next/image";
import Reveal from "@/components/Reveal";
import { visionMission } from "@/content/pages";

/**
 * OUR VISION / GOALS & OBJECTIVES / OUR MISSION.
 * The live site rotated these in an auto-playing Swiper carousel; here all
 * three cards are always visible and readable (no auto-advance, no motion
 * the visitor cannot pause).
 */
export default function VisionMission() {
  return (
    <section
      aria-label="Vision, goals and mission"
      className="bg-canvas py-16 sm:py-20 lg:py-24"
    >
      <div className="wrap">
        <ul className="grid gap-6 lg:gap-10">
          {visionMission.map((card, index) => (
            <li key={card.title} className="h-full">
              <Reveal y={18} className="h-full">
                <article className="group relative grid overflow-hidden rounded-2xl bg-ink text-white shadow-soft md:grid-cols-2">
                  <div className={index === 1 ? "relative min-h-56 overflow-hidden md:order-last" : "relative min-h-56 overflow-hidden"}>
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  </div>
                  <div className="relative my-auto p-7 sm:p-10 lg:p-14">
                    <span
                      aria-hidden="true"
                      className="mb-4 block h-1 w-10 rounded-full bg-brand"
                    />
                    <h3 className="font-heading text-2xl lg:text-3xl font-extrabold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-surface sm:text-base">
                      {card.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
