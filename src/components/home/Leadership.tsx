import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { asset } from "@/lib/content";
import { itemUrl } from "@/lib/gallery";
import { PLACEMENTS, placed } from "@/lib/placements";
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

export default function Leadership({ imageId }: { imageId?: string } = {}) {
  if (leadership.length === 0) return null;

  // With one person we present a statement, not a one-card grid.
  const solo = leadership.length === 1;

  // No founder portrait has been supplied, and the board's building is not
  // a place this organisation owns. The team itself is the honest subject.
  const team = placed(imageId ?? PLACEMENTS.homeLeadership);

  return (
    <section data-tone="light"
      className="bg-[var(--color-ivory)]"
      aria-labelledby="leadership"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="shell grid items-center gap-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] lg:grid-cols-[0.95fr_1.05fr]">
        <div>
        <SectionHeading
          eyebrow="Our leadership"
          lead="The people behind the"
          accent="movement."
          tone="light"
          id="leadership"
        />

        {solo ? (
          <div className="mt-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] max-w-3xl border-l-2 border-[var(--color-orange)] pl-7 lg:pl-9">
            <p
              className="font-display text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)" }}
            >
              {leadership[0].name}
            </p>
            <p className="mt-2 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-orange-ink)]">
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
          <ul className="mt-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
                <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-orange-ink)]">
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

        {team ? (
          <figure className="mx-auto w-fit overflow-hidden rounded-[0.75rem] shadow-[0_40px_80px_-40px_rgba(7,26,43,0.55)]">
            <Image
              src={itemUrl(team)}
              alt={team.alt}
              width={team.width}
              height={team.height}
              sizes="(max-width: 1024px) 92vw, 52vw"
              className="h-auto max-h-[21rem] w-auto max-w-full sm:max-h-[28rem]"
            />
          </figure>
        ) : null}
      </div>
    </section>
  );
}
