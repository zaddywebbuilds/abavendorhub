import dynamic from "next/dynamic";
import SectionHeading from "@/components/ui/SectionHeading";
import partnershipsJson from "../../../content/partnerships.json";

const InterlockedRings = dynamic(
  () => import("@/components/golden/InterlockedRings"),
);

interface Pathway {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  published: boolean;
}

export default function Partnerships() {
  const pathways = (partnershipsJson.pathways as Pathway[])
    .filter((p) => p.published)
    .sort((a, b) => a.order - b.order);

  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-navy)]"
      aria-labelledby="partnerships"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(75% 60% at 82% 24%, rgba(21,90,131,0.5) 0%, transparent 62%)",
        }}
      />

      <div className="shell">
        {/* The board puts the rings at the left and the words at the right,
            with the three pathways reading as one line of plain columns
            rather than as three bordered cards. */}
        <div className="grid items-center gap-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] lg:grid-cols-[0.95fr_1.05fr]">
          <div className="order-2 h-[16rem] sm:h-[20rem] lg:order-1 lg:h-[26rem]">
            <InterlockedRings />
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Partnerships"
              lead="Together, we can"
              accent="advance Abia."
              id="partnerships"
            />
            <p className="lead mt-7 text-white/70" style={{ maxWidth: "var(--measure)" }}>
              Partner with Aba Vendors Hub to unlock opportunity, empower
              local businesses and drive inclusive, lasting economic growth.
            </p>

            <ul className="mt-9 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[var(--color-gold)]/35">
              {pathways.map((p) => (
                <li key={p.id} className="sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <h3 className="font-display italic leading-snug text-white [font-size:1.02rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-white/55">
                    {p.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
