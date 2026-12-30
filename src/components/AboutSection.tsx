import Image from "next/image";
import Reveal from "@/components/Reveal";
import { home } from "@/content/pages";

/**
 * Home "About" block: paragraph on the left, laboratory illustration on the
 * right. Injected spam anchors from the live HTML are not reproduced.
 */
export default function AboutSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative isolate lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-surface blur-lg"
          />
          <span
            aria-hidden="true"
            className="mb-6 block h-1 w-14 rounded-full bg-accent"
          />
          <p className="text-pretty text-lg leading-relaxed text-slate md:text-xl md:leading-9">
            <strong className="font-heading font-bold text-ink">
              {home.about.lead}
            </strong>
            {home.about.body}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[420px]">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-linear-to-br from-accent/15 via-transparent to-beige/25 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-linear-to-br from-accent-soft via-white to-surface px-6 pt-8 shadow-soft sm:px-10 sm:pt-10">
              <div
                aria-hidden="true"
                className="absolute left-6 top-6 h-16 w-16 rounded-full border border-accent/15 bg-white/60"
              />
              <div
                aria-hidden="true"
                className="absolute right-8 top-10 h-3 w-3 rounded-full bg-accent/40"
              />
              <div
                aria-hidden="true"
                className="absolute right-16 top-24 h-2 w-2 rounded-full bg-brand/60"
              />
              <Image
                src="/images/laboratory.svg"
                alt="Illustration of laboratory glassware: a test tube, a conical flask and a round-bottom flask with orange and grey liquids and bubbles rising above them."
                width={400}
                height={360}
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 420px, 78vw"
                className="relative h-auto w-full"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
