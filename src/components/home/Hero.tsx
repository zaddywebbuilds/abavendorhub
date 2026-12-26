import dynamic from "next/dynamic";
import CTALink from "@/components/ui/CTALink";
import GoldenConnection from "@/components/golden/GoldenConnection";
import { asset, homepageStatistics, organisation } from "@/lib/content";

const HeroMedallion = dynamic(
  () => import("@/components/golden/HeroMedallion"),
);

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-navy)]">
      {/* Depth: a cool wash from the top left, warmth pooling bottom right. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(120% 90% at 12% 0%, #16456b 0%, transparent 55%), radial-gradient(90% 70% at 88% 100%, rgba(255,145,77,0.22) 0%, transparent 60%), linear-gradient(180deg, #0b263d 0%, #081d31 100%)",
        }}
      />

      {/* The sculpture sits behind the words, never over them. It is sized
          and placed so the headline never crosses it at any breakpoint, and
          it is hidden outright on small screens where there is no room. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 hidden
                   md:block md:right-[-8%] md:top-[20%] md:h-[20rem] md:w-[20rem]
                   lg:right-[1%] lg:top-[16%] lg:h-[26rem] lg:w-[26rem]
                   xl:right-[4%] xl:h-[30rem] xl:w-[30rem]"
      >
        <HeroMedallion logoUrl={asset("/brand/logo.webp")} />
      </div>

      <div className="shell relative z-10 pt-[clamp(7rem,4rem+8vw,11rem)] pb-[clamp(11rem,8rem+10vw,16rem)]">
        <div className="max-w-[46rem]">
          <p className="eyebrow text-[var(--color-gold)]">
            {[organisation.contact.city, organisation.contact.state, organisation.contact.country].join(", ")}
          </p>

          <h1
            className="mt-6 text-white"
            style={{ fontSize: "var(--text-hero)" }}
          >
            Connecting Minds.
            <br />
            <span className="accent">Advancing Abia.</span>
          </h1>

          <p className="lead mt-7 text-white/75">
            Empowering local entrepreneurs. Building a stronger business
            ecosystem across Abia State.
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <CTALink href="/impact">Discover our impact</CTALink>
            <CTALink href="/partnerships" variant="secondary">
              Partner with us
            </CTALink>
          </div>

          {/* Verified figures only. Each traces to the client record. */}
          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-x-6 gap-y-4 border-t border-white/12 pt-8">
            {homepageStatistics.map((stat) => (
              <div key={stat.id}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span
                    className="block font-display font-bold text-[var(--color-gold)]"
                    style={{ fontSize: "var(--text-h3)" }}
                  >
                    {stat.prefix}
                    {stat.value}
                    {stat.suffix}
                  </span>
                  <span className="mt-1 block text-[0.78rem] leading-snug text-white/55">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* The Golden Connection begins here and carries into Our Story. */}
      <GoldenConnection
        shape="sweep"
        drive="scroll"
        className="absolute inset-x-0 bottom-[-3rem] -z-[5] h-[15rem] sm:h-[19rem] lg:h-[23rem]"
      />
    </section>
  );
}
