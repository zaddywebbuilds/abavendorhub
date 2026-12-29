"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldenConnection from "@/components/golden/GoldenConnection";
import { milestoneImage, milestones } from "@/lib/content";

/**
 * The milestone exhibition platforms.
 *
 * Each edition stands on its own plinth, as on the approved board: a framed
 * photographic panel raised on a turned cylinder, with its reflection in the
 * polished floor beneath. The three step up from left to right, and the
 * Golden Connection runs through the row behind them.
 *
 * The dimension here is real CSS 3D — the row has a perspective origin, the
 * panels are rotated in it, and the plinths are built from an elliptical top
 * and a shaded barrel — rather than a flat card with a drop shadow. It costs
 * nothing on the GPU, which matters because the hero is already running a
 * WebGL canvas directly above.
 *
 * Each platform lights as the travelling pulse reaches it: a gold rim, a
 * lift, and the photograph brightening out of the navy. Driven by one
 * IntersectionObserver, so it costs nothing while the section is away.
 */

/**
 * A turned cylinder carrying the edition's name on its face, as the board
 * draws it: elliptical cap, shaded barrel, elliptical foot.
 */
function Plinth({
  lit,
  title,
  period,
}: {
  lit: boolean;
  title: string;
  period: string;
}) {
  return (
    <div className="relative mx-auto h-[5.6rem] w-[82%]">
      {/* Barrel */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-[1rem] top-[1rem] transition-all duration-700"
        style={{
          background:
            "linear-gradient(90deg, #02090f 0%, #0a2135 14%, #1b4a71 38%, #2f6d9c 50%, #1b4a71 62%, #0a2135 86%, #02090f 100%)",
          boxShadow: lit
            ? "inset 0 -14px 26px -10px rgba(244,195,106,0.5), inset 0 10px 18px -12px rgba(255,255,255,0.35)"
            : "inset 0 10px 18px -12px rgba(255,255,255,0.18)",
        }}
      />
      {/* Cap */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2rem] rounded-[50%] transition-all duration-700"
        style={{
          background:
            "radial-gradient(70% 140% at 50% 14%, #3b7aa8 0%, #1d4e76 42%, #0d2b44 72%, #061826 100%)",
          boxShadow: lit
            ? "0 0 0 1px color-mix(in srgb, var(--color-gold) 48%, transparent)"
            : "0 0 0 1px rgba(255,255,255,0.07)",
        }}
      />
      {/* Foot */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[2rem] rounded-[50%]"
        style={{ background: "#030c16" }}
      />
      {/* Machined gold lip around the cap, lighting with the platform */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-[1.85rem] h-[2px] transition-opacity duration-700"
        style={{
          opacity: lit ? 1 : 0.3,
          background:
            "linear-gradient(90deg, transparent 2%, rgba(244,195,106,0.25) 14%, var(--color-gold) 50%, rgba(244,195,106,0.25) 86%, transparent 98%)",
          boxShadow: lit ? "0 0 14px -2px rgba(244,195,106,0.65)" : "none",
        }}
      />
      {/* Where the plinth meets the floor. */}
      <div
        aria-hidden
        className="absolute inset-x-[-6%] bottom-[-0.55rem] h-5 rounded-[50%]"
        style={{
          background:
            "radial-gradient(50% 100% at 50% 50%, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 45%, transparent 78%)",
          filter: "blur(4px)",
        }}
      />

      {/* The name, cut into the plinth face. */}
      <div className="absolute inset-x-2 bottom-[1.15rem] top-[2.1rem] flex flex-col items-center justify-center text-center">
        <h3 className="font-display italic leading-tight text-white [font-size:clamp(0.95rem,0.85rem+0.3vw,1.15rem)]">
          {title}
        </h3>
        <p
          className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-700"
          style={{ color: lit ? "var(--color-gold)" : "rgba(255,255,255,0.82)" }}
        >
          {period}
        </p>
      </div>
    </div>
  );
}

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
      { threshold: 0.3, rootMargin: "0px 0px -8% 0px" },
    );

    refs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The row steps up left to right, as on the board.
  const step = ["lg:mt-10", "lg:mt-5", "lg:mt-0"];
  // Each panel turns a few degrees towards the centre of the row.
  const turn = [7, 0, -7];

  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-navy)]"
      aria-labelledby="milestones"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(70% 50% at 50% 72%, rgba(21,90,131,0.3) 0%, transparent 65%), linear-gradient(180deg, #0b263d 0%, #071a2b 100%)",
        }}
      />

      {/* The Golden Connection runs through the row, behind the panels and
          over the plinths, tying the three editions into one line. */}
      <GoldenConnection
        shape="arc"
        drive="scroll"
        width={0.5}
        className="absolute inset-x-0 top-[46%] -z-10 h-[20rem] lg:h-[26rem]"
      />

      <div className="shell relative">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionHeading
            eyebrow="Three milestones"
            lead="One growing"
            accent="community."
            id="milestones"
            className="max-w-xl"
          />
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-white/60 lg:pb-2 lg:text-right">
            Four editions since 2024, from a roadshow on Aba&rsquo;s streets to
            the Mega Experience. These are the three that changed what the
            Hub could do.
          </p>
        </div>

        <ol
          className="mt-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] grid gap-8 md:grid-cols-3 md:gap-5 lg:gap-8"
          style={{ perspective: "1600px", perspectiveOrigin: "50% 40%" }}
        >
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
                className={step[i] ?? ""}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Link
                  href={`/events/${m.editionSlug}`}
                  className="group mx-auto block w-fit"
                >
                  <article
                    className="transition-transform duration-700"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: `rotateY(${turn[i] ?? 0}deg) translateZ(${isLit ? 26 : 0}px)`,
                      transitionTimingFunction: "var(--ease-cinematic)",
                    }}
                  >
                    {/* ---- the framed panel, standing upright ---- */}
                    <div
                      className="relative h-[14rem] w-auto overflow-hidden rounded-[0.4rem] bg-[#061624] transition-all duration-700 sm:h-[18rem] lg:h-[21.5rem]"
                      style={{
                        // The box takes the picture's own proportions, so
                        // object-contain leaves no letterboxing and the row
                        // shares one height without trimming anything.
                        aspectRatio:
                          m.imageWidth && m.imageHeight
                            ? `${m.imageWidth} / ${m.imageHeight}`
                            : "3 / 4",
                        transitionTimingFunction: "var(--ease-cinematic)",
                        border: "1px solid",
                        borderColor: isLit
                          ? "color-mix(in srgb, var(--color-gold) 70%, transparent)"
                          : "rgba(255,255,255,0.1)",
                        boxShadow: isLit
                          ? "0 30px 54px -18px rgba(0,0,0,0.92), 0 0 46px -14px rgba(244,195,106,0.45), inset 0 1px 0 rgba(255,255,255,0.14)"
                          : "0 26px 48px -20px rgba(0,0,0,0.88), inset 0 1px 0 rgba(255,255,255,0.08)",
                      }}
                    >
                      {img && m.imageWidth && m.imageHeight ? (
                        <Image
                          src={img}
                          alt={`${m.title}, ${m.period}`}
                          width={m.imageWidth}
                          height={m.imageHeight}
                          sizes="(max-width: 768px) 60vw, 26vw"
                          className="h-full w-full object-contain transition-all duration-[900ms]"
                          style={{
                            filter: isLit
                              ? "saturate(1) brightness(1)"
                              : "saturate(0.9) brightness(0.84)",
                          }}
                        />
                      ) : (
                        // No photography supplied for this edition yet.
                        <div className="flex h-56 items-center justify-center bg-[var(--color-navy-700)]">
                          <span className="px-6 text-center text-xs uppercase tracking-[0.18em] text-white/35">
                            Photography to follow
                          </span>
                        </div>
                      )}

                      {/* The light the ribbon delivers to this panel. */}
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

                    <Plinth lit={isLit} title={m.title} period={m.period} />

                    {/* ---- a sheen on the floor, not a second picture ---- */}
                    <div
                      aria-hidden
                      className="mx-auto h-8 w-[70%] rounded-[50%] transition-opacity duration-700"
                      style={{
                        opacity: isLit ? 0.55 : 0.25,
                        background:
                          "radial-gradient(60% 100% at 50% 0%, rgba(244,195,106,0.3) 0%, rgba(21,90,131,0.16) 45%, transparent 75%)",
                        filter: "blur(5px)",
                      }}
                    />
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
