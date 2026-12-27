import type { ReactNode } from "react";

/**
 * The headline pattern used on every approved board: an eyebrow with a gold
 * dash, then a serif display heading whose closing clause turns orange.
 *
 * Pass the heading as two parts so the colour break is a content decision,
 * not a string-splitting trick.
 */
export default function SectionHeading({
  eyebrow,
  lead,
  accent,
  tone = "dark",
  as: Tag = "h2",
  id,
  className = "",
  children,
}: {
  eyebrow?: string;
  lead: string;
  accent?: string;
  /** "dark" = light type on navy. "light" = navy type on ivory. */
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  const eyebrowColor =
    tone === "dark"
      ? "text-[var(--color-gold)]"
      : "text-[var(--color-orange-ink)]";
  const headingColor =
    tone === "dark" ? "text-white" : "text-[var(--color-navy)]";

  return (
    <div className={className}>
      {eyebrow && (
        <p className={`eyebrow ${eyebrowColor}`}>{eyebrow}</p>
      )}
      <Tag
        id={id}
        className={`mt-5 ${headingColor}`}
        style={{
          fontSize: Tag === "h1" ? "var(--text-hero)" : "var(--text-h2)",
        }}
      >
        {lead}
        {accent && (
          <>
            {" "}
            <span className="accent">{accent}</span>
          </>
        )}
      </Tag>
      {children}
    </div>
  );
}
