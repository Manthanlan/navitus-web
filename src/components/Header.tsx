"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/icons";
import { aboutLinks, primaryNav } from "@/content/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function desktopItemClass(active: boolean) {
  return [
    "inline-flex items-center gap-1.5 min-h-11 px-3 py-2 text-[13px] font-bold tracking-wide xl:px-3.5 xl:text-sm",
    active
      ? "text-accent underline underline-offset-8 decoration-2"
      : "text-ink hover:bg-accent-soft/70 hover:text-accent-strong",
  ].join(" ");
}

export default function Header() {
  const pathname = usePathname();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const aboutItemRef = useRef<HTMLLIElement>(null);
  const aboutButtonRef = useRef<HTMLButtonElement>(null);
  const aboutPanelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenus = () => {
    setAboutOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    const header = headerRef.current!;
    const update = () => header.toggleAttribute("data-scrolled", window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  /* Close the desktop dropdown when clicking anywhere outside it. */
  useEffect(() => {
    if (!aboutOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        aboutItemRef.current &&
        !aboutItemRef.current.contains(event.target as Node)
      ) {
        setAboutOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [aboutOpen]);

  /* Mobile menu: Escape closes and returns focus to the toggle; an outside
     pointer press closes it; crossing to the desktop breakpoint closes it. */
  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
      else setAboutOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const handleAboutButtonKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setAboutOpen(true);
      window.requestAnimationFrame(() => {
        aboutPanelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
      });
    }
  };

  const handleAboutAreaKeyDown = (
    event: ReactKeyboardEvent<HTMLLIElement>,
  ) => {
    if (event.key === "Escape" && aboutOpen) {
      event.stopPropagation();
      setAboutOpen(false);
      aboutButtonRef.current?.focus();
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
        }}
        className="glass-header"
      >
        <div className="flex items-center justify-between gap-2">
          <Link href="/#hero" className="inline-flex shrink-0 items-center" onClick={closeMenus}>
            <Image
              src="/images/navitus.svg"
              alt="Navitus Chemicals Private Limited"
              width={858}
              height={211}
              data-header-logo
              unoptimized
              loading="eager"
              className="h-auto w-[clamp(7rem,16vw,10rem)]"
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {/* ABOUT US dropdown */}
              <li
                ref={aboutItemRef}
                className="relative"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setAboutOpen(false);
                }}
                onKeyDown={handleAboutAreaKeyDown}
              >
                <button
                  ref={aboutButtonRef}
                  type="button"
                  aria-expanded={aboutOpen}
                  aria-controls="about-menu"
                  onClick={() => setAboutOpen((open) => !open)}
                  onKeyDown={handleAboutButtonKeyDown}
                  className={[
                    desktopItemClass(aboutLinks.some((link) => isActive(pathname, link.href))),
                    "cursor-pointer",
                  ].join(" ")}
                >
                  ABOUT US
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      aboutOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div className="pointer-events-none absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3">
                  <div
                    ref={aboutPanelRef}
                    id="about-menu"
                    inert={!aboutOpen}
                    className={`pointer-events-auto rounded-xl border border-line bg-surface p-2 shadow-lift transition-[opacity,translate] duration-200 ease-out ${
                      aboutOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <ul className="flex flex-col gap-0.5">
                      {aboutLinks.map((link) => {
                        const active = isActive(pathname, link.href);
                        return (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setAboutOpen(false)}
                              aria-current={active ? "page" : undefined}
                              className={`flex items-center justify-between rounded-xl px-4 py-3 text-[13px] font-bold tracking-wide ${
                                active
                                  ? "bg-accent-soft text-accent-strong"
                                  : "text-ink hover:bg-accent-soft hover:text-accent-strong"
                              }`}
                            >
                              {link.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </li>

              {primaryNav.slice(1).map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={link.href === "/contact-us" ? "ml-3 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[13px] font-bold tracking-wide text-white hover:bg-accent-strong" : desktopItemClass(active)}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile / tablet toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-surface/40 text-ink hover:border-accent/30 hover:bg-accent-soft hover:text-accent-strong lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>

        <noscript>
          <style>{'header button, header nav[aria-label="Primary"]{display:none} header{position:static!important;margin-block:1rem;border-radius:1rem!important}'}</style>
          <nav aria-label="Primary links" className="wrap flex flex-wrap gap-4 pb-4 text-sm font-semibold">
            {[...aboutLinks, ...primaryNav.slice(1)].map(link => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
          </nav>
        </noscript>
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="animate-menu-in absolute inset-x-0 top-full mt-2 rounded-3xl max-h-[calc(100dvh-6rem)] overflow-y-auto border-b border-line bg-surface shadow-lift lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap py-3">
              <ul className="flex flex-col">
                <li>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3.5 text-sm font-bold tracking-wide text-ink hover:bg-accent-soft/70 hover:text-accent-strong [&::-webkit-details-marker]:hidden">
                      ABOUT US
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="h-4 w-4 text-muted transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <ul className="mb-2 ml-4 mt-1 space-y-1 border-l border-line pl-3">
                      {aboutLinks.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={closeMenus}
                            aria-current={isActive(pathname, link.href) ? "page" : undefined}
                            className={`block rounded-xl px-3 py-3 text-sm font-semibold tracking-wide ${
                              isActive(pathname, link.href)
                                ? "bg-accent-soft text-accent-strong"
                                : "text-slate hover:bg-accent-soft hover:text-accent-strong"
                            }`}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>

                {primaryNav.slice(1).map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMenus}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-3 py-3.5 text-sm font-bold tracking-wide ${
                          active
                            ? "bg-accent-soft text-accent-strong"
                            : "text-ink hover:bg-accent-soft/70 hover:text-accent-strong"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
