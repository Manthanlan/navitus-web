import Link from "next/link";
import { home } from "@/content/pages";
import { ArrowRightIcon } from "./icons";
import Categories from "./Categories";
import LiquidTransition from "./LiquidTransition";

export default function WelcomeStrip() {
  return (
    <section id="welcome" className="welcome on-dark relative bg-ink text-surface">
      <LiquidTransition />
      <div className="wrap text-center">
        <h2 className="mx-auto max-w-[16em] leading-[1.13] font-semibold tracking-[-.04em]">
          {home.welcome.title}
        </h2>
        <Link href={home.welcome.ctaHref} className="contact mt-8 bg-surface text-ink">
          {home.welcome.cta}
          <ArrowRightIcon className="size-5 -rotate-45" />
        </Link>
        <Categories />
      </div>
    </section>
  );
}
