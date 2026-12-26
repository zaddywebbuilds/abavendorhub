import dynamic from "next/dynamic";
import CTALink from "@/components/ui/CTALink";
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

const ICONS: Record<string, React.ReactNode> = {
  institution: (
    <path
      d="M3 9l9-5 9 5M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  chart: (
    <path
      d="M4 20V11m5 9V5m5 15v-7m5 7V8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
  ),
  handshake: (
    <path
      d="M8 12l3-3 3 3 2.5-2.5L21 13l-4 4-2-2-3 3-3-3-2 2-4-4 4.5-3.5L8 12z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      fill="none"
    />
  ),
};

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
        <div className="grid items-center gap-[clamp(2rem,1rem+4vw,4rem)] lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="Partnerships"
              lead="Together, we can"
              accent="advance Abia."
              id="partnerships"
            />
            <p className="lead mt-7 text-white/70">
              Partner with Aba Vendors Hub to empower local entrepreneurs,
              expand market access and drive inclusive economic growth across
              Abia.
            </p>
            <CTALink href="/partnerships" className="mt-9">
              Start a partnership
            </CTALink>
          </div>

          <div className="h-[16rem] sm:h-[20rem] lg:h-[24rem]">
            <InterlockedRings />
          </div>
        </div>

        <ul className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] grid gap-5 md:grid-cols-3">
          {pathways.map((p) => (
            <li
              key={p.id}
              className="rounded-sm border border-white/10 bg-white/[0.035] p-6 transition-colors duration-500 hover:border-[var(--color-gold)]/40 lg:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[var(--color-orange)]/15 text-[var(--color-orange)]">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                  {ICONS[p.icon]}
                </svg>
              </span>
              <h3
                className="mt-5 text-white"
                style={{ fontSize: "var(--text-h4)" }}
              >
                {p.title}
              </h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">
                {p.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
