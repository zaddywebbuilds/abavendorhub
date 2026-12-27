import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import { flagshipEdition, homepageStatistics } from "@/lib/content";
import { itemUrl } from "@/lib/gallery";
import { PLACEMENTS, placed } from "@/lib/placements";

/**
 * The flagship band, followed by the impact figures.
 *
 * The photograph sits beside the words as a framed object on the surface,
 * never behind them: the client's instruction is that no image or video is
 * used as a backdrop anywhere on the site. It is laid out at its own
 * proportions so no part of the frame is cropped away.
 */
export default function MegaExperience() {
  const flagship = flagshipEdition;
  if (!flagship) return null;

  const floor = placed(PLACEMENTS.homeFlagship);
  const figures = homepageStatistics;

  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-[var(--color-navy)]"
        aria-labelledby="mega-experience"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(80% 60% at 18% 22%, rgba(21,90,131,0.45) 0%, transparent 62%), linear-gradient(180deg, #0b263d 0%, #081d31 100%)",
          }}
        />

        <div className="shell grid items-center gap-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow text-[var(--color-gold)]">
              Aba Vendors Mega Experience
            </p>
            <h2
              id="mega-experience"
              className="mt-5 text-white"
              style={{ fontSize: "clamp(2.2rem, 1.5rem + 2.6vw, 3.6rem)" }}
            >
              Where Abia meets <span className="accent">opportunity.</span>
            </h2>

            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/70">
              <span className="font-semibold text-[var(--color-gold)]">
                {flagship.displayDate}
              </span>
              {flagship.venue && (
                <>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-white/35" />
                  <span>
                    {flagship.venue}, {flagship.city}
                  </span>
                </>
              )}
            </p>

            <CTALink href={`/events/${flagship.slug}`} className="mt-8">
              Explore the experience
            </CTALink>
          </div>

          {floor ? (
            <figure className="mx-auto w-fit overflow-hidden rounded-[0.75rem] shadow-[0_40px_90px_-44px_rgba(0,0,0,0.9)] ring-1 ring-[var(--color-gold)]/25">
              <Image
                src={itemUrl(floor)}
                alt={floor.alt}
                width={floor.width}
                height={floor.height}
                sizes="(max-width: 1024px) 92vw, 58vw"
                className="h-auto max-h-[21rem] w-auto max-w-full sm:max-h-[30rem]"
              />
            </figure>
          ) : null}
        </div>
      </section>

      {/* ------------------------------------------------- impact strip -- */}
      <section
        className="relative z-10 bg-[var(--color-ink)]"
        aria-labelledby="impact"
      >
        <div className="shell">
          <div className="flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10 md:py-8">
            <h2
              id="impact"
              className="shrink-0 text-white"
              style={{ fontSize: "clamp(1.6rem, 1.1rem + 1.5vw, 2.3rem)" }}
            >
              Our <span className="accent">impact.</span>
            </h2>

            <dl className="grid flex-1 grid-cols-1 gap-y-4 sm:grid-cols-3 sm:divide-x sm:divide-[var(--color-gold)]/35">
              {figures.map((s) => (
                <div
                  key={s.id}
                  className="flex items-baseline justify-start gap-3 sm:justify-center"
                >
                  <dd
                    className="font-display font-bold leading-none text-white"
                    style={{ fontSize: "clamp(1.6rem, 1.2rem + 1.3vw, 2.2rem)" }}
                  >
                    {s.prefix}
                    {s.value}
                    <span className="text-[var(--color-gold)]">{s.suffix}</span>
                  </dd>
                  <dt className="text-[0.85rem] leading-tight text-white/65">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
