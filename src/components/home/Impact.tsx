import CTALink from "@/components/ui/CTALink";
import CountUp from "@/components/ui/CountUp";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldenConnection from "@/components/golden/GoldenConnection";
import { statistics } from "@/lib/content";

export default function Impact() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-ink)]"
      aria-labelledby="impact"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <GoldenConnection
        shape="arc"
        drive="scroll"
        className="absolute inset-x-0 top-0 -z-10 h-[14rem] opacity-80 lg:h-[18rem]"
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our impact"
            lead="Numbers we can"
            accent="stand behind."
            id="impact"
            className="max-w-xl"
          />
          <CTALink href="/impact" variant="secondary">
            See the full picture
          </CTALink>
        </div>

        <dl className="mt-[clamp(3rem,2rem+3vw,4.5rem)] grid gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.id}
              className="bg-[var(--color-ink)] p-7 transition-colors duration-500 hover:bg-[var(--color-navy-900)] lg:p-8"
            >
              <dd
                className="block font-display font-bold leading-none text-[var(--color-gold)]"
                style={{ fontSize: "var(--text-display)" }}
              >
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </dd>
              <dt className="mt-4 font-sans text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-white">
                {stat.label}
              </dt>
              <p className="mt-3 text-[0.85rem] leading-relaxed text-white/50">
                {stat.explanation}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
