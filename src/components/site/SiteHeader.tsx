"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset, organisation } from "@/lib/content";

const NAV = [
  { href: "/about", label: "Our Story" },
  { href: "/events", label: "Mega Experience" },
  { href: "/vendors", label: "Vendors" },
  { href: "/gallery", label: "Gallery" },
  { href: "/impact", label: "Impact" },
  { href: "/partnerships", label: "Partnerships" },
];

const CTA = { href: "/join", label: "Join the Hub" };

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation, and lock the body while it is open.
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the drawer, as people expect of an overlay menu, and
  // hands focus back to the button that opened it. Without that the
  // focus lands on <body> and a keyboard user loses their place entirely.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      // Always opaque. A transparent bar reads cleanly over the navy hero
      // but puts nav links straight on top of body copy the moment an
      // ivory section scrolls under it.
      className={`sticky top-0 z-50 -mb-[4.5rem] border-b bg-[var(--color-navy)] transition-shadow duration-500 lg:-mb-20 ${
        scrolled
          ? "border-white/10 shadow-[0_14px_34px_-24px_rgba(0,0,0,0.9)]"
          : "border-transparent"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${organisation.name} — home`}
        >
          <Image
            src={asset("/brand/logo.webp")}
            alt=""
            width={44}
            height={44}
            priority
            className="h-10 w-10 rounded-full lg:h-11 lg:w-11"
          />
          <span className="hidden font-sans text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-white sm:inline">
            Aba Vendors Hub
          </span>
          <span
            aria-hidden
            className="hidden h-px w-8 bg-gradient-to-r from-[var(--color-gold)] to-transparent lg:block"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative whitespace-nowrap py-2 text-[0.875rem] transition-colors ${
                    isActive(item.href)
                      ? "text-[var(--color-gold)]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[var(--color-gold)]" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={CTA.href}
            className="hidden rounded-full bg-[var(--color-orange)] px-5 py-2.5 text-[0.85rem] font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-gold)] sm:inline-block"
          >
            {CTA.label}
          </Link>

          <button
            type="button"
            ref={toggleRef}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          >
            <span className="sr-only">
              {open ? "Close menu" : "Open menu"}
            </span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              {open ? (
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer — a real list, not a shrunken desktop bar */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-white/10 bg-[var(--color-navy)] lg:hidden"
      >
        <nav aria-label="Primary mobile" className="shell py-6">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-white/8">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block py-4 font-display text-2xl ${
                    isActive(item.href)
                      ? "text-[var(--color-gold)]"
                      : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={CTA.href}
            className="mt-6 block rounded-full bg-[var(--color-orange)] py-3.5 text-center font-semibold text-[var(--color-ink)]"
          >
            {CTA.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
