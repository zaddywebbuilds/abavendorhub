import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const BASE =
  "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.9375rem] font-semibold transition-all duration-300 min-h-[48px]";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-[var(--color-orange)] text-[var(--color-ink)] hover:bg-[var(--color-gold)] hover:shadow-[0_10px_34px_-12px_rgba(244,195,106,0.75)]",
  secondary:
    "border border-white/30 text-white hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]",
  ghost:
    "border border-[var(--color-navy)]/20 text-[var(--color-navy)] hover:border-[var(--color-orange-ink)] hover:text-[var(--color-orange-ink)]",
};

export default function CTALink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      {children}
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
    </Link>
  );
}
