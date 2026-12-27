import { organisation } from "@/lib/content";

/**
 * The ivory mission and vision panel from the approved board.
 *
 * The two titles stack at the left in very large display type — navy, then
 * orange — with a single gold rule separating them from the two paragraphs
 * on the right. The sculptural element here is the typography and the rule;
 * nothing is allowed to compete with two short statements of intent.
 */
export default function MissionVision() {
  return (
    <section data-tone="light"
      className="relative isolate overflow-hidden bg-[var(--color-ivory)]"
      aria-labelledby="mission-vision"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      {/* Gold sweeps, kept faint and well away from the text column. */}
      <svg
        aria-hidden
        viewBox="0 0 600 400"
        className="pointer-events-none absolute -right-28 -top-28 h-[24rem] w-[24rem] opacity-55 lg:h-[32rem] lg:w-[32rem]"
      >
        <defs>
          <linearGradient id="mv-gold-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4c36a" stopOpacity="0" />
            <stop offset="45%" stopColor="#d9a44b" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f9ddaa" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path d="M30 370 C 190 300, 330 190, 380 20" fill="none"
          stroke="url(#mv-gold-a)" strokeWidth="2.5" />
        <path d="M90 390 C 260 320, 400 200, 455 30" fill="none"
          stroke="url(#mv-gold-a)" strokeWidth="1.2" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 600 400"
        className="pointer-events-none absolute -bottom-28 -left-28 h-[20rem] w-[20rem] opacity-45 lg:h-[26rem] lg:w-[26rem]"
      >
        <path d="M570 30 C 400 110, 250 210, 180 380" fill="none"
          stroke="url(#mv-gold-a)" strokeWidth="2.5" />
      </svg>

      <div className="shell relative">
        <h2 id="mission-vision" className="sr-only">
          Our mission and vision
        </h2>

        <div className="grid items-center gap-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] lg:grid-cols-[0.95fr_1.05fr]">
          <p
            className="font-display font-bold leading-[1.05] tracking-[-0.015em]"
            style={{ fontSize: "clamp(2.5rem, 1.6rem + 3.2vw, 4.4rem)" }}
          >
            <span className="block text-[var(--color-navy)]">Our mission.</span>
            <span className="block text-[var(--color-orange-ink)]">Our vision.</span>
          </p>

          <div className="space-y-7 lg:border-l lg:border-[var(--color-navy)]/15 lg:pl-[clamp(2rem,1rem+3vw,4rem)]">
            <div>
              <h3 className="sr-only">Our mission</h3>
              <p
                className="text-[var(--color-ink)]/80"
                style={{ fontSize: "var(--text-lead)", maxWidth: "var(--measure)" }}
              >
                {organisation.mission}
              </p>
            </div>
            <div>
              <h3 className="sr-only">Our vision</h3>
              <p
                className="text-[var(--color-ink)]/80"
                style={{ fontSize: "var(--text-lead)", maxWidth: "var(--measure)" }}
              >
                {organisation.vision}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
