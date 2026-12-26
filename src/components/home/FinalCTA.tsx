import CTALink from "@/components/ui/CTALink";
import GoldenConnection from "@/components/golden/GoldenConnection";
import { organisation } from "@/lib/content";

export default function FinalCTA() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-navy)]"
      aria-labelledby="final-cta"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(70% 90% at 50% 120%, rgba(255,145,77,0.28) 0%, transparent 62%)",
        }}
      />

      {/* The Golden Connection closes the page where it opened it. */}
      <GoldenConnection
        shape="arc"
        drive="loop"
        className="absolute inset-x-0 bottom-[-4rem] -z-10 h-[18rem] opacity-85 lg:h-[24rem]"
      />

      <div className="shell relative text-center">
        <p className="eyebrow justify-center text-[var(--color-gold)]">
          Join us
        </p>
        <h2
          id="final-cta"
          className="mx-auto mt-6 max-w-[20ch] text-white"
          style={{ fontSize: "var(--text-display)" }}
        >
          Be part of Abia&rsquo;s <span className="accent">next chapter.</span>
        </h2>
        <p className="lead mx-auto mt-6 text-white/70">
          {organisation.shortDescription}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <CTALink href="/join">Join the community</CTALink>
          <CTALink href="/partnerships" variant="secondary">
            Partner with us
          </CTALink>
        </div>
      </div>
    </section>
  );
}
