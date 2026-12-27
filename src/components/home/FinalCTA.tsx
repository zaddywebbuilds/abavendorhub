import Link from "next/link";

/**
 * The closing band from the approved board: a solid orange strip, the
 * invitation set in display serif at the left, two outlined buttons at the
 * right. No photograph, no ribbon — after a long navy page this is the one
 * flat colour field, and the stop it provides is the point of it.
 */
const BUTTON =
  "group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[var(--color-ink)]/55 px-7 py-3.5 text-[0.9375rem] font-semibold text-[var(--color-ink)] transition-all duration-300 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white";

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden
      className="transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M2 8h11M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function FinalCTA() {
  return (
    <section
      className="bg-[var(--color-orange)]"
      aria-labelledby="final-cta"
      style={{ paddingBlock: "clamp(1.75rem,1.3rem+1.9vw,2.75rem)" }}
    >
      <div className="shell">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <h2
            id="final-cta"
            className="max-w-[16ch] text-[var(--color-ink)]"
            style={{ fontSize: "clamp(1.9rem, 1.3rem + 2vw, 3rem)" }}
          >
            Be part of Abia&rsquo;s next chapter.
          </h2>

          <div className="flex flex-col gap-3.5 sm:flex-row lg:shrink-0 lg:border-l lg:border-[var(--color-ink)]/30 lg:pl-12">
            <Link href="/join" className={BUTTON}>
              Join the community
              <Arrow />
            </Link>
            <Link href="/partnerships" className={BUTTON}>
              Partner with us
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
