import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import { achievements, home } from "@/content/pages";

/**
 * "Industry Achivements" band (heading spelling kept from the live site).
 * Numbers count up once when the cards scroll into view; the server HTML
 * already contains the final figures for no-JS and reduced-motion visitors.
 */
export default function Achievements() {
  return (
    <section
      aria-labelledby="achievements-title"
      className="on-dark relative isolate overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid bg-grid-fade absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-accent/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="wrap relative">
        <Reveal y={16}>
          <h2
            id="achievements-title"
            className="text-center font-heading text-3xl font-extrabold text-balance text-white sm:text-4xl lg:text-5xl"
          >
            {home.achievements.title}
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-1 w-16 rounded-full bg-brand"
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-3 lg:mt-16 lg:gap-6">
          {achievements.map((stat, index) => (
            <li key={stat.label} className="h-full">
              <Reveal delay={index * 0.1} className="h-full">
                <article className="group flex h-full flex-col items-center rounded-xl border border-white/10 bg-white/[0.05] px-3 lg:px-6 py-8 text-center transition-transform duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-white/[0.08] sm:py-10">
                  <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                    {stat.label}
                  </h3>
                  <p className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-4xl xl:text-5xl">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
