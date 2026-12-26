"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldenConnection from "@/components/golden/GoldenConnection";
import { milestoneImage, milestones } from "@/lib/content";

/**
 * The milestone platforms.
 *
 * Each sits at a different depth, as on the approved board. As the Golden
 * Connection sweeps through the section, each platform lights in turn: a gold
 * rim, a lift, and the photograph brightening out of the navy. Driven by
 * IntersectionObserver rather than a scroll handler per card, so it costs
 * nothing while the section is away.
 */
export default function Milestones() {
  const [lit, setLit] = useState<Set<string>>(new Set());
  const refs = useRef(new Map<string, HTMLElement>());

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        setLit((prev) => {
          const next = new Set(prev);
          for (const entry of entries) {
            const id = entry.target.getAttribute("data-milestone");
            // Light once and stay lit. No flicker on scroll-back.
            if (id && entry.isIntersecting) next.add(id);
          }
          return next;
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
    );

    refs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Depth offsets, largest in the middle, as on the reference board.
  const depth = ["lg:translate-y-10", "lg:-translate-y-4", "lg:translate-y-6"];

  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-navy)]"
      aria-labelledby="milestones"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <GoldenConnection
        shape="descent"
        drive="scroll"
        className="absolute inset-x-0 top-[18%] -z-10 h-[22rem] opacity-90 lg:h-[30rem]"
      />

      <div className="shell relative">
        <SectionHeading
          eyebrow="Milestones"
          lead="Three milestones. One growing"
          accent="community."
          id="milestones"
          className="max-w-2xl"
        />

        <ol className="mt-[clamp(3rem,2rem+3vw,5rem)] grid gap-7 md:grid-cols-3 md:gap-6 lg:gap-8">
          {milestones.map((m, i) => {
            const isLit = lit.has(m.id);
            const img = milestoneImage(m);

            return (
              <li
                key={m.id}
                data-milestone={m.id}
                ref={(el) => {
                  if (el) refs.current.set(m.id, el);
                }}
                className={`${depth[i] ?? ""} transition-transform duration-700`}
                style={{ transitionTimingFunction: "var(--ease-cinematic)" }}
              >
                <Link
                  href={`/events/${m.editionSlug}`}
                  className="group block h-full"
                >
                  <article
                    className="relative h-full overflow-hidden rounded-sm border transition-all duration-700"
                    style={{
                      transitionTimingFunction: "var(--ease-cinematic)",
                      borderColor: isLit
                        ? "color-mix(in srgb, var(--color-gold) 55%, transparent)"
                        : "rgba(255,255,255,0.09)",
                      boxShadow: isLit
                        ? "0 26px 60px -28px rgba(244,195,106,0.55)"
                        : "0 0 0 rgba(0,0,0,0)",
                      transform: isLit ? "translateY(-6px)" : "none",
                      background:
                        "linear-gradient(180deg, rgba(21,90,131,0.22) 0%, rgba(8,29,49,0.9) 100%)",
                    }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {img ? (
                        <Image
                          src={img}
                          alt={`${m.title}, ${m.period}`}
                          fill
                          sizes="(max-width: 768px) 92vw, 31vw"
                          className="object-cover transition-all duration-[900ms] group-hover:scale-[1.04]"
                          style={{
                            // The platform dims only slightly before the
                            // light reaches it; the photograph stays legible.
                            filter: isLit
                              ? "saturate(1) brightness(1)"
                              : "saturate(0.92) brightness(0.88)",
                          }}
                        />
                      ) : (
                        // No photography supplied for this edition yet.
                        <div className="flex h-full items-center justify-center bg-[var(--color-navy-700)]">
                          <span className="px-6 text-center text-xs uppercase tracking-[0.18em] text-white/35">
                            Photography to follow
                          </span>
                        </div>
                      )}

                      {/* The light the ribbon delivers to this platform. */}
                      <div
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-px transition-opacity duration-700"
                        style={{
                          opacity: isLit ? 1 : 0,
                          background:
                            "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
                        }}
                      />
                    </div>

                    <div className="p-6 lg:p-7">
                      <p
                        className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-700"
                        style={{
                          color: isLit
                            ? "var(--color-gold)"
                            : "rgba(255,255,255,0.4)",
                        }}
                      >
                        {m.period}
                      </p>
                      <h3
                        className="mt-3 text-white"
                        style={{ fontSize: "var(--text-h4)" }}
                      >
                        {m.title}
                      </h3>
                      <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">
                        {m.blurb}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[0.82rem] font-semibold text-[var(--color-orange)]">
                        View this edition
                        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden
                          className="transition-transform duration-300 group-hover:translate-x-1">
                          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor"
                            strokeWidth="1.8" strokeLinecap="round"
                            strokeLinejoin="round" fill="none" />
                        </svg>
                      </span>
                    </div>
                  </article>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
