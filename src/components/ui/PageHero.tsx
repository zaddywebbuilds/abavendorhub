import type { ReactNode } from "react";
import GoldenConnection from "@/components/golden/GoldenConnection";

/**
 * The shared masthead for interior pages: navy band, eyebrow with gold dash,
 * serif headline whose closing clause turns orange, and the Golden Connection
 * running along the foot of the band so the motif carries across the site.
 */
export default function PageHero({
  eyebrow,
  lead,
  accent,
  intro,
  children,
}: {
  eyebrow: string;
  lead: string;
  accent?: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-navy)]">
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(110% 80% at 10% 0%, #16456b 0%, transparent 58%), linear-gradient(180deg, #0b263d 0%, #081d31 100%)",
        }}
      />

      <div className="shell relative z-10 pt-[clamp(7rem,4rem+8vw,10rem)] pb-[clamp(5rem,3rem+6vw,8rem)]">
        <p className="eyebrow text-[var(--color-gold)]">{eyebrow}</p>
        <h1
          className="mt-6 max-w-[18ch] text-white"
          style={{ fontSize: "var(--text-display)" }}
        >
          {lead}
          {accent && (
            <>
              {" "}
              <span className="accent">{accent}</span>
            </>
          )}
        </h1>
        {intro && <p className="lead mt-7 text-white/70">{intro}</p>}
        {children}
      </div>

      <GoldenConnection
        shape="arc"
        drive="scroll"
        className="absolute inset-x-0 bottom-[-5rem] -z-[5] h-[12rem] opacity-80 lg:h-[16rem]"
      />
    </section>
  );
}
