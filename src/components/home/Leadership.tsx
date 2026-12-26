import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { asset } from "@/lib/content";
import leadershipJson from "../../../content/leadership.json";

export interface Person {
  id: string;
  name: string;
  role: string;
  biography: string | null;
  photo: string | null;
  links: { label: string; url: string }[];
  order: number;
  published: boolean;
}

export const leadership: Person[] = (leadershipJson.people as Person[])
  .filter((p) => p.published)
  .sort((a, b) => a.order - b.order);

export default function Leadership() {
  if (leadership.length === 0) return null;

  // With one person we present a statement, not a one-card grid.
  const solo = leadership.length === 1;

  return (
    <section
      className="bg-[var(--color-ivory)]"
      aria-labelledby="leadership"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Leadership"
          lead="The people behind the"
          accent="movement."
          tone="light"
          id="leadership"
          className="max-w-2xl"
        />

        {solo ? (
          <div className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] max-w-3xl border-l-2 border-[var(--color-orange)] pl-7 lg:pl-9">
            <p
              className="font-display text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)" }}
            >
              {leadership[0].name}
            </p>
            <p className="mt-2 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-orange)]">
              {leadership[0].role}
            </p>
            {leadership[0].biography && (
              <p
                className="mt-5 text-[var(--color-ink)]/75"
                style={{ maxWidth: "var(--measure)" }}
              >
                {leadership[0].biography}
              </p>
            )}
            <p
              className="mt-5 text-[var(--color-ink)]/70"
              style={{ maxWidth: "var(--measure)" }}
            >
              Aba Vendors Hub began with her observation that small businesses
              in Abia were struggling to make sales, to connect with one
              another, and to be seen. The rest followed from saying so out
              loud.
            </p>
          </div>
        ) : (
          <ul className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((p) => (
              <li key={p.id}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--color-ivory-200)]">
                  {p.photo ? (
                    <Image
                      src={asset(p.photo)}
                      alt={`${p.name}, ${p.role}`}
                      fill
                      sizes="(max-width: 640px) 92vw, 31vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.18em] text-[var(--color-navy)]/35">
                      Photograph to follow
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-[1.15rem] text-[var(--color-navy)]">
                  {p.name}
                </h3>
                <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-orange)]">
                  {p.role}
                </p>
                {p.biography && (
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-[var(--color-ink)]/70">
                    {p.biography}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
