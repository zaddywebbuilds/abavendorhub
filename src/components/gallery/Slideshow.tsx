"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { itemUrl, posterUrl, type GalleryItem } from "@/lib/gallery";

/**
 * The slide show the client asked for: "You can do the pictures and video I
 * am sending as a slide show."
 *
 * Advances on its own, pauses on hover or focus, and does not auto-advance at
 * all under prefers-reduced-motion or while a video slide is playing.
 */
export default function Slideshow({
  items,
  title,
  interval = 5000,
}: {
  items: GalleryItem[];
  title: string;
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const go = useCallback(
    (delta: number) => setIndex((i) => (i + delta + items.length) % items.length),
    [items.length],
  );

  const current = items[index];
  const isVideo = current?.type === "video";

  useEffect(() => {
    if (paused || reduced || isVideo || items.length < 2) return;
    const id = setTimeout(() => go(1), interval);
    return () => clearTimeout(id);
  }, [index, paused, reduced, isVideo, interval, go, items.length]);

  const region = useRef<HTMLDivElement>(null);
  if (!current) return null;

  return (
    <div
      ref={region}
      role="group"
      aria-roledescription="carousel"
      aria-label={title}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[var(--color-ivory-200)] sm:aspect-[16/10]">
        {isVideo ? (
          <video
            key={current.id}
            src={itemUrl(current)}
            poster={posterUrl(current)}
            controls
            playsInline
            preload="metadata"
            aria-label={current.alt}
            className="h-full w-full object-contain"
          />
        ) : (
          <Image
            key={current.id}
            src={itemUrl(current)}
            alt={current.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 94vw, 60vw"
            className="object-contain"
          />
        )}
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 flex flex-wrap items-center justify-between gap-3"
      >
        <p className="text-[0.85rem] text-[var(--color-ink)]/65">
          <span className="sr-only">Slide </span>
          {index + 1} of {items.length} — {current.caption}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-navy)]/25 text-[var(--color-navy)] transition-colors hover:border-[var(--color-orange-ink)]"
          >
            <span className="sr-only">Previous slide</span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M14 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.7"
                strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="min-h-[44px] rounded-full border border-[var(--color-navy)]/25 px-5 text-[0.82rem] font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-orange-ink)]"
          >
            {paused || reduced || isVideo ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-navy)]/25 text-[var(--color-navy)] transition-colors hover:border-[var(--color-orange-ink)]"
          >
            <span className="sr-only">Next slide</span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7"
                strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
