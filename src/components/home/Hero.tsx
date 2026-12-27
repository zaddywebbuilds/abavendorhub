import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import GoldenConnection from "@/components/golden/GoldenConnection";
import { asset, homepageStatistics, organisation } from "@/lib/content";
import { itemUrl } from "@/lib/gallery";
import { PLACEMENTS, placed } from "@/lib/placements";

export default function Hero() {
  const band = placed(PLACEMENTS.homeHeroBand);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--color-navy)]">
        {/* Depth behind everything: cool at top left, warm pooling right. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-30"
          style={{
            background:
              "radial-gradient(120% 90% at 10% 0%, #16456b 0%, transparent 56%), linear-gradient(180deg, #0b263d 0%, #081d31 100%)",
          }}
        />

        {/* A real photograph of the fair floor, in the band between the
            headline and the sculpture. It is beside the words, never
            behind them. */}
        {band ? (
        <div
          aria-hidden
          className="absolute inset-y-0 left-[36%] right-[14%] -z-20 hidden md:block"
        >
          <Image
            src={band ? itemUrl(band) : ""}
            alt=""
            fill
            sizes="50vw"
            className="object-cover object-center"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.3) 14%, rgba(0,0,0,0.8) 30%, #000 42%, #000 80%, transparent 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 14%, #000 28%, #000 78%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.3) 14%, rgba(0,0,0,0.8) 30%, #000 42%, #000 80%, transparent 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 14%, #000 28%, #000 78%, transparent 100%)",
              WebkitMaskComposite: "source-in",
            }}
          />
          {/* The tint has to fade out at the same edges as the photograph.
              Left as a full rectangle it was the hard vertical line down
              the left of the frame — the photograph itself was never the
              problem. */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,38,61,0.9) 0%, rgba(11,38,61,0.26) 24%, rgba(11,38,61,0.06) 50%, rgba(8,29,49,0.78) 100%)",
              maskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.3) 14%, rgba(0,0,0,0.8) 30%, #000 42%, #000 80%, transparent 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 14%, #000 28%, #000 78%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.3) 14%, rgba(0,0,0,0.8) 30%, #000 42%, #000 80%, transparent 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 14%, #000 28%, #000 78%, transparent 100%)",
              WebkitMaskComposite: "source-in",
            }}
          />
        </div>
        ) : null}

        {/* The approved hero artwork, supplied by the client. It carries its
            own ground and depth, so nothing is layered behind it; the left
            edge is masked away so it meets the flat navy without a seam and
            never runs under the headline. */}
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 -z-10 hidden w-[62%] md:block lg:w-[58%] xl:w-[55%]"
        >
          <Image
            src={asset("/brand/hero-elephant.webp")}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 0px, 60vw"
            className="object-contain object-right-bottom"
            style={{
              // Fade the artwork out along both the left and the top edge,
              // so its own dark field never shows as a rectangle against
              // the hero's gradient. Two masks, intersected.
              maskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.18) 12%, rgba(0,0,0,0.55) 34%, #000 56%), linear-gradient(180deg, transparent 0%, #000 16%, #000 94%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.18) 12%, rgba(0,0,0,0.55) 34%, #000 56%), linear-gradient(180deg, transparent 0%, #000 16%, #000 94%, transparent 100%)",
              WebkitMaskComposite: "source-in",
            }}
          />
        </div>

        <div className="shell relative z-10 pt-[clamp(5.75rem,5rem+1.4vw,6.75rem)] pb-[clamp(3rem,2rem+3.5vw,5rem)]">
          <div className="max-w-[30rem]">
            <p className="eyebrow text-[var(--color-gold)]">{organisation.name}</p>

            <h1
              className="mt-6 text-white"
              style={{ fontSize: "clamp(2.9rem, 1.9rem + 3.4vw, 5rem)" }}
            >
              Connecting Minds.
              <br />
              <span className="accent">Advancing Abia.</span>
            </h1>

            <p className="lead mt-7 max-w-[26rem] text-white/75">
              Empowering local entrepreneurs. Building a stronger business
              ecosystem across Abia State.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <CTALink href="/impact">Discover our impact</CTALink>
              <CTALink href="/partnerships" variant="secondary">
                Partner with us
              </CTALink>
            </div>
          </div>

          {/* Narrow screens have no room beside the headline, so the
              sculpture takes its own band underneath rather than being
              dropped. Whole image, no crop. */}
          <Image
            src={asset("/brand/hero-elephant.webp")}
            alt=""
            aria-hidden
            width={1004}
            height={941}
            sizes="100vw"
            className="mt-10 h-auto w-full md:hidden"
          />
        </div>

        {/* The Golden Connection begins here and carries into Our Story. */}
        <GoldenConnection
          shape="sweep"
          drive="scroll"
          className="pointer-events-none absolute inset-x-0 bottom-[-4rem] -z-[5] h-[13rem] sm:h-[16rem] lg:h-[19rem]"
        />
      </section>

      {/* ------------------------------------------------- figures band -- */}
      <section
        aria-label="Aba Vendors Hub in numbers"
        className="relative z-10 border-y border-white/10 bg-[#081d31]"
      >
        <div className="shell">
          <dl className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {homepageStatistics.map((stat) => (
              <div
                key={stat.id}
                className="flex items-baseline justify-center gap-3 py-5 sm:py-6"
              >
                <dd
                  className="font-display font-bold leading-none text-white"
                  style={{ fontSize: "clamp(1.9rem, 1.3rem + 1.7vw, 2.6rem)" }}
                >
                  {stat.prefix}
                  {stat.value}
                  <span className="text-[var(--color-gold)]">{stat.suffix}</span>
                </dd>
                <dt className="text-[0.88rem] leading-tight text-white/65">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
