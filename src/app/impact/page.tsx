import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CTALink from "@/components/ui/CTALink";
import CountUp from "@/components/ui/CountUp";
import { editions, statistics, vendorCountLabel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our impact",
  description:
    "Verified figures from four editions of the Aba Vendors Hub trade fairs and the Aba Vendors Mega Experience.",
  alternates: { canonical: "/impact" },
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        imageId="me-089-2026"
        eyebrow="Our impact"
        lead="Numbers we can"
        accent="stand behind."
        intro="Every figure below comes from the organisation's own record of its four editions. Nothing here is estimated."
      />

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell">
          <dl className="grid gap-px overflow-hidden rounded-sm bg-[var(--color-navy)]/12 sm:grid-cols-2 lg:grid-cols-4">
            {statistics.map((s) => (
              <div key={s.id} className="bg-[var(--color-ivory)] p-7 lg:p-8">
                <dd
                  className="block font-display font-bold leading-none text-[var(--accent-text,var(--color-orange))]"
                  style={{ fontSize: "var(--text-display)" }}
                >
                  <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
                <dt className="mt-4 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-navy)]">
                  {s.label}
                </dt>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-[var(--color-ink)]/65">
                  {s.explanation}
                </p>
              </div>
            ))}
          </dl>

          {/* Participation, edition by edition */}
          <h2
            className="mt-[clamp(3.5rem,2rem+4vw,6rem)] text-[var(--color-navy)]"
            style={{ fontSize: "var(--text-h2)" }}
          >
            Participation, edition by <span className="accent">edition.</span>
          </h2>

          <div className="mt-9 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">
                Registered vendors at each edition of the Aba Vendors Hub trade
                fairs
              </caption>
              <thead>
                <tr className="border-b border-[var(--color-navy)]/25">
                  {["Edition", "Dates", "Venue", "Registered vendors"].map(
                    (h) => (
                      <th
                        key={h}
                        scope="col"
                        className="py-3 pr-5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-navy)]"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {[...editions].reverse().map((e) => (
                  <tr
                    key={e.slug}
                    className="border-b border-[var(--color-navy)]/12"
                  >
                    <th
                      scope="row"
                      className="py-4 pr-5 font-display text-[1.02rem] font-normal text-[var(--color-navy)]"
                    >
                      {e.shortName}
                    </th>
                    <td className="py-4 pr-5 text-[0.9rem] text-[var(--color-ink)]/75">
                      {e.displayDate}
                    </td>
                    <td className="py-4 pr-5 text-[0.9rem] text-[var(--color-ink)]/75">
                      {e.venue ?? <span className="opacity-45">Not recorded</span>}
                    </td>
                    <td className="py-4 pr-5 text-[0.9rem] text-[var(--color-ink)]/75">
                      {vendorCountLabel(e) ?? (
                        <span className="opacity-45">Not recorded</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* What the third edition gave back */}
          <div className="mt-[clamp(3rem,2rem+3vw,4.5rem)] rounded-sm border border-[var(--color-navy)]/15 p-7 lg:p-9">
            <h3
              className="text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)" }}
            >
              Beyond the stalls
            </h3>
            <p
              className="mt-4 text-[var(--color-ink)]/75"
              style={{ maxWidth: "var(--measure)" }}
            >
              The third edition went further than trade. Alongside the fair the
              organisation ran side attractions and gave back to the community
              around it.
            </p>
            <ul className="mt-5 space-y-2.5">
              {(editions.find((e) => e.slug === "trade-fair-3-2025")
                ?.highlights ?? []).map((h) => (
                <li
                  key={h}
                  className="flex gap-3 text-[0.95rem] text-[var(--color-ink)]/80"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-orange)]"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Testimonials are deliberately absent until verified. */}
          <p className="mt-10 text-sm text-[var(--color-ink)]/55">
            Vendor success stories and testimonials will be published here once
            they have been gathered and confirmed with the businesses
            concerned.
          </p>

          <CTALink href="/partnerships" className="mt-10">
            Partner with us
          </CTALink>
        </div>
      </section>
    </>
  );
}
