import { organisation } from "@/lib/content";

/**
 * The ivory editorial section from the approved board.
 *
 * The gold curves are drawn as flat SVG rather than WebGL: this section is
 * about reading two paragraphs, and nothing may compete with them.
 */
export default function MissionVision() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-ivory)]"
      aria-labelledby="mission-vision"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      {/* Gold curve, top right */}
      <svg
        aria-hidden
        viewBox="0 0 600 400"
        className="pointer-events-none absolute -right-24 -top-24 h-[22rem] w-[22rem] opacity-60 lg:h-[30rem] lg:w-[30rem]"
      >
        <defs>
          <linearGradient id="mv-gold-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4c36a" stopOpacity="0" />
            <stop offset="45%" stopColor="#d9a44b" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f9ddaa" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M30 370 C 190 300, 330 190, 380 20"
          fill="none"
          stroke="url(#mv-gold-a)"
          strokeWidth="2.5"
        />
        <path
          d="M90 390 C 260 320, 400 200, 455 30"
          fill="none"
          stroke="url(#mv-gold-a)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Gold curve, bottom left */}
      <svg
        aria-hidden
        viewBox="0 0 600 400"
        className="pointer-events-none absolute -bottom-28 -left-28 h-[20rem] w-[20rem] opacity-50 lg:h-[26rem] lg:w-[26rem]"
      >
        <path
          d="M570 30 C 400 110, 250 210, 180 380"
          fill="none"
          stroke="url(#mv-gold-a)"
          strokeWidth="2.5"
        />
      </svg>

      <div className="shell relative">
        <h2 id="mission-vision" className="sr-only">
          Our mission and vision
        </h2>

        <div className="grid gap-[clamp(3rem,2rem+4vw,6rem)] lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[var(--color-orange)]">Our mission</p>
            <p
              className="mt-7 font-display leading-[1.22] text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)", maxWidth: "22ch" }}
            >
              Our{" "}
              <span className="italic text-[var(--color-orange)]">mission.</span>
            </p>
            <p
              className="mt-6 text-[var(--color-ink)]/78"
              style={{
                fontSize: "var(--text-lead)",
                maxWidth: "var(--measure)",
              }}
            >
              {organisation.mission}
            </p>
          </div>

          <div className="lg:border-l lg:border-[var(--color-navy)]/12 lg:pl-[clamp(2rem,1rem+3vw,4rem)]">
            <p className="eyebrow text-[var(--color-orange)]">Our vision</p>
            <p
              className="mt-7 font-display leading-[1.22] text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)", maxWidth: "22ch" }}
            >
              Our{" "}
              <span className="italic text-[var(--color-orange)]">vision.</span>
            </p>
            <p
              className="mt-6 text-[var(--color-ink)]/78"
              style={{
                fontSize: "var(--text-lead)",
                maxWidth: "var(--measure)",
              }}
            >
              {organisation.vision}
            </p>
          </div>
        </div>

        <p className="mt-[clamp(3rem,2rem+3vw,4.5rem)] border-t border-[var(--color-navy)]/12 pt-8 font-display text-[var(--text-h4)] italic text-[var(--color-navy)]">
          {organisation.motto}
        </p>
      </div>
    </section>
  );
}
