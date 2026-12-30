import Image from "next/image";
import { MailIcon, PhoneIcon } from "@/components/icons";
import { site } from "@/content/site";

const addressColumns = [site.registeredOffice, site.factoryAddress] as const;

export default function Footer() {
  return (
    <footer className="on-dark relative bg-ink text-beige">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-linear-to-r from-accent via-brand to-accent"
      />

      <div className="wrap grid gap-10 py-14 md:grid-cols-2 md:gap-x-10 md:gap-y-12 md:py-20 lg:grid-cols-3 lg:gap-12">
        <div className="flex flex-col items-start">
          <span className="inline-flex rounded-xl bg-beige px-4 py-3">
            <Image
              src="/images/navitus.svg"
              alt="Navitus Chemicals Private Limited"
              width={858}
              height={211}
              unoptimized
              className="h-auto w-44"
            />
          </span>
          <p className="mt-6 max-w-sm leading-7 text-beige">{site.tagline}</p>
          <a href={site.emailHref} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-white hover:underline">
            <MailIcon className="size-4 text-brand" />{site.email}
          </a>
        </div>

        {addressColumns.map((column) => (
          <div key={column.label}>
            <h2 className="font-heading text-xl font-bold text-white">
              {column.label}
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 mb-5 block h-0.5 w-12 rounded-full bg-brand"
            />
            <address className="leading-7 not-italic text-beige">
              {column.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-4">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-md font-semibold text-white hover:text-beige"
              >
                <PhoneIcon aria-hidden="true" className="h-4 w-4 text-brand" />
                {site.phoneDisplayLong}
              </a>
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-center gap-x-1 gap-y-2 py-4 text-center text-sm leading-relaxed text-beige">
          <span>{site.copyright}</span>
          <span className="inline-flex items-center gap-3">
            {site.credit}
            <Image
              src="/images/glowmint.webp"
              alt=""
              width={942}
              height={865}
              sizes="44px"
              className="h-auto w-[44px] rounded-lg"
            />
          </span>
        </div>
      </div>
    </footer>
  );
}
