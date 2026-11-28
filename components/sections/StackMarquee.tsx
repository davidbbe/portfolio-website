"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { getLenis } from "@/hooks/useSmoothScroll";
import { stackRows } from "@/lib/content/sections";
import { prefersReducedMotion } from "@/lib/motion";

/** Two rows of the stack that drift in opposite directions, speed up with scroll speed and lean into it. */
export default function StackMarquee() {
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const rows = trackRefs.current
      .filter((t): t is HTMLDivElement => Boolean(t))
      .map((track, i) => ({ track, dir: i % 2 === 0 ? 1 : -1, x: 0, half: 0 }));

    const measure = () =>
      rows.forEach((row) => {
        row.half = row.track.scrollWidth / 2;
        if (row.dir < 0 && row.x === 0) row.x = -row.half;
      });
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);

    let skew = 0;
    let lastDir = 1;
    const tick = (_time: number, deltaMs: number) => {
      const f = Math.min(deltaMs / 16.7, 3);
      const v = getLenis()?.velocity ?? 0;
      if (v > 0.5) lastDir = 1;
      else if (v < -0.5) lastDir = -1;
      skew += (Math.max(-10, Math.min(10, -v * 0.35)) - skew) * 0.1 * f;
      const speed = (0.7 + Math.min(Math.abs(v) * 0.45, 18)) * f;
      rows.forEach((row) => {
        if (!row.half) return;
        row.x -= speed * row.dir * lastDir;
        if (row.x <= -row.half) row.x += row.half;
        if (row.x > 0) row.x -= row.half;
        row.track.style.transform = `translate3d(${row.x}px,0,0) skewX(${skew}deg)`;
      });
    };
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("resize", measure);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <section className="stack" aria-label="Tech stack">
      {stackRows.map((row, i) => (
        <div key={i} className={i % 2 === 1 ? "marquee marquee--outline" : "marquee"}>
          <div
            ref={(el) => {
              trackRefs.current[i] = el;
            }}
            className="marquee__track"
          >
            {/* The row repeats once so the loop is seamless; the copy is hidden from screen readers. */}
            {[...row, ...row].map((item, j) => (
              <span key={j} aria-hidden={j >= row.length ? true : undefined}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
