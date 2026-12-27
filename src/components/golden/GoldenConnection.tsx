"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import GoldenRibbonFallback from "./GoldenRibbonFallback";

const GoldenRibbonScene = dynamic(() => import("./GoldenRibbonScene"), {
  ssr: false,
  loading: () => null,
});

/** Shapes available to callers. Each is a set of CatmullRom control points. */
const SHAPES: Record<string, [number, number, number][]> = {
  // The long sweep under the hero: enters low left, rises, crosses, exits right.
  sweep: [
    [-6.6, -1.15, -1.2],
    [-3.6, -0.25, 0.3],
    [-1.0, 0.3, 0.8],
    [1.8, 0.12, 0.2],
    [4.0, -0.5, -0.5],
    [6.6, -1.0, -1.3],
  ],
  // A shallower arc for band sections between content blocks.
  arc: [
    [-6.6, -0.62, -0.8],
    [-3.2, 0.2, 0.3],
    [0, 0.45, 0.6],
    [3.2, 0.2, 0.3],
    [6.6, -0.62, -0.8],
  ],
  // A descending run used alongside the milestone platforms.
  descent: [
    [-6.2, 1.5, -0.9],
    [-2.8, 0.55, 0.4],
    [0.4, -0.35, 0.7],
    [3.4, -1.1, 0.1],
    [6.2, -2.1, -0.9],
  ],
};

export type GoldenShape = keyof typeof SHAPES;

export interface GoldenConnectionProps {
  shape?: GoldenShape;
  className?: string;
  /**
   * How the pulse is driven.
   * "scroll" ties it to the host section's travel through the viewport.
   * "loop"   runs it continuously while the section is visible.
   */
  drive?: "scroll" | "loop";
  /** Face width of the metallic band, in world units. */
  width?: number;
}

export default function GoldenConnection({
  shape = "sweep",
  className = "",
  drive = "scroll",
  width,
}: GoldenConnectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const active = useRef(false);

  // "pending" until we know whether this device should get WebGL at all.
  const [mode, setMode] = useState<"pending" | "webgl" | "fallback">("pending");
  const [quality, setQuality] = useState<"high" | "low">("high");

  /* -- capability and preference gate -------------------------------- */
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setMode("fallback");
      return;
    }

    // Save-Data is an explicit request to spend nothing. Honour it.
    // effectiveType is only a bandwidth estimate, and the 3D cost here is GPU
    // rather than download, so a slow connection drops quality instead.
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData) {
      setMode("fallback");
      return;
    }
    const slowLink = /^(slow-)?2g$/.test(conn?.effectiveType ?? "");

    // Does this device actually have WebGL?
    let supported = false;
    try {
      const canvas = document.createElement("canvas");
      supported = Boolean(
        canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
      );
    } catch {
      supported = false;
    }
    if (!supported) {
      setMode("fallback");
      return;
    }

    // Low-powered: few cores, or a small screen doing 3× pixels.
    const cores = navigator.hardwareConcurrency ?? 4;
    const smallAndDense =
      window.innerWidth < 768 && window.devicePixelRatio > 2;
    setQuality(slowLink || cores <= 4 || smallAndDense ? "low" : "high");
    setMode("webgl");
  }, []);

  /* -- visibility: never render a canvas nobody is looking at -------- */
  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        active.current = entry.isIntersecting;
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.hidden) active.current = false;
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  /* -- progress ------------------------------------------------------ */
  useEffect(() => {
    if (mode !== "webgl") return;

    if (drive === "loop") {
      let raf = 0;
      const start = performance.now();
      const tick = (now: number) => {
        if (active.current) {
          progress.current = ((now - start) / 7000) % 1;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }

    const el = hostRef.current;
    if (!el) return;

    let raf = 0;
    const measure = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 as the section's top reaches the bottom of the viewport,
      // 1 as its bottom leaves the top.
      const travelled = vh - rect.top;
      const total = vh + rect.height;
      progress.current = Math.min(Math.max(travelled / total, 0), 1);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode, drive]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {mode === "webgl" ? (
        <GoldenRibbonScene
          progress={progress}
          active={active}
          points={SHAPES[shape]}
          quality={quality}
          width={width}
        />
      ) : (
        <GoldenRibbonFallback shape={shape} />
      )}
    </div>
  );
}
