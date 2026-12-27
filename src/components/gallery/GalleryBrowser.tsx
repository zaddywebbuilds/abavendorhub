"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { itemUrl, posterUrl, type GalleryItem } from "@/lib/gallery";

interface EditionOption {
  slug: string;
  label: string;
}

const PAGE = 36;

export default function GalleryBrowser({
  items,
  editions,
}: {
  items: GalleryItem[];
  editions: EditionOption[];
}) {
  const [edition, setEdition] = useState("");
  const [kind, setKind] = useState<"" | "image" | "video">("");
  const [visible, setVisible] = useState(PAGE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (!edition || i.edition === edition) && (!kind || i.type === kind),
      ),
    [items, edition, kind],
  );

  const shown = filtered.slice(0, visible);
  const current = openIndex == null ? null : filtered[openIndex];

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((i) =>
        i == null ? i : (i + delta + filtered.length) % filtered.length,
      );
    },
    [filtered.length],
  );

  /* Keyboard: Escape closes, arrows move, Tab is trapped in the dialog. */
  useEffect(() => {
    if (openIndex == null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button, [href], video",
        );
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  function openAt(i: number, trigger: HTMLElement) {
    lastFocused.current = trigger;
    setOpenIndex(i);
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            setEdition("");
            setVisible(PAGE);
          }}
          aria-pressed={edition === ""}
          className={`min-h-[44px] rounded-full px-5 text-[0.85rem] font-semibold transition-colors ${
            edition === ""
              ? "bg-[var(--color-orange)] text-[var(--color-ink)]"
              : "border border-[var(--color-navy)]/20 text-[var(--color-navy)] hover:border-[var(--color-navy)]"
          }`}
        >
          All editions
        </button>
        {editions.map((e) => (
          <button
            key={e.slug}
            type="button"
            onClick={() => {
              setEdition(e.slug);
              setVisible(PAGE);
            }}
            aria-pressed={edition === e.slug}
            className={`min-h-[44px] rounded-full px-5 text-[0.85rem] font-semibold transition-colors ${
              edition === e.slug
                ? "bg-[var(--color-orange)] text-[var(--color-ink)]"
                : "border border-[var(--color-navy)]/20 text-[var(--color-navy)] hover:border-[var(--color-navy)]"
            }`}
          >
            {e.label}
          </button>
        ))}

        <span aria-hidden className="mx-1 hidden h-6 w-px bg-[var(--color-navy)]/20 sm:block" />

        {([
          ["", "Everything"],
          ["image", "Photos"],
          ["video", "Video"],
        ] as const).map(([value, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setKind(value);
              setVisible(PAGE);
            }}
            aria-pressed={kind === value}
            className={`min-h-[44px] rounded-full px-5 text-[0.85rem] font-semibold transition-colors ${
              kind === value
                ? "bg-[var(--color-navy)] text-white"
                : "border border-[var(--color-navy)]/20 text-[var(--color-navy)] hover:border-[var(--color-navy)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-5 text-[0.88rem] text-[var(--color-ink)]/60">
        Showing {shown.length} of {filtered.length}
      </p>

      {/* Grid */}
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {shown.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={(e) => openAt(i, e.currentTarget)}
              className="group block w-full overflow-hidden rounded-sm text-left"
            >
              <span className="relative block aspect-square overflow-hidden rounded-sm bg-[var(--color-ivory-200)]">
                {item.type === "video" ? (
                  <>
                    {posterUrl(item) ? (
                      // Just the still. The video is fetched only when opened.
                      <Image
                        src={posterUrl(item)!}
                        alt={item.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
                        className="object-cover"
                      />
                    ) : (
                      <video
                        src={itemUrl(item)}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span
                      aria-hidden
                      className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-orange)]"
                    >
                      <svg width="11" height="12" viewBox="0 0 12 13" aria-hidden>
                        <path d="M1 1l10 5.5L1 12z" fill="#071a2b" />
                      </svg>
                    </span>
                  </>
                ) : (
                  <Image
                    src={itemUrl(item)}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                )}
              </span>
              <span className="mt-2 block text-[0.76rem] text-[var(--color-ink)]/55">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {visible < filtered.length && (
        <button
          type="button"
          onClick={() => setVisible((v) => v + PAGE)}
          className="mx-auto mt-10 block min-h-[48px] rounded-full border border-[var(--color-navy)]/25 px-8 font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-orange-ink)] hover:text-[var(--color-orange-ink)]"
        >
          Load more
        </button>
      )}

      {/* Lightbox */}
      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[100] flex flex-col bg-[rgba(7,26,43,0.96)] p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-[0.85rem] text-white/70">
              {(openIndex ?? 0) + 1} of {filtered.length}
            </p>
            <button
              type="button"
              onClick={close}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white"
            >
              <span className="sr-only">Close</span>
              <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden>
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
            {current.type === "video" ? (
              <video
                key={current.id}
                src={itemUrl(current)}
                poster={posterUrl(current)}
                controls
                autoPlay
                playsInline
                className="max-h-full max-w-full rounded-sm"
              />
            ) : (
              <Image
                key={current.id}
                src={itemUrl(current)}
                alt={current.alt}
                width={1600}
                height={1600}
                className="max-h-full w-auto rounded-sm object-contain"
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => step(-1)}
              className="min-h-[48px] rounded-full border border-white/25 px-6 text-[0.88rem] font-semibold text-white transition-colors hover:border-white"
            >
              Previous
            </button>
            <p className="min-w-0 flex-1 text-center text-[0.85rem] text-white/70">
              {current.caption}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              className="min-h-[48px] rounded-full border border-white/25 px-6 text-[0.88rem] font-semibold text-white transition-colors hover:border-white"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
