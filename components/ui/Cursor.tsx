"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { hasFinePointer } from "@/lib/motion";

/**
 * A small dot that trails the pointer, drawn with difference blending so it reads on paper and ink.
 * It grows over links and buttons and hides over `[data-cursor="hide"]` (the work rows show a preview instead).
 * Mouse and trackpad only; touch devices keep the native behaviour.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot || !hasFinePointer()) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let x = mx;
    let y = my;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null;
      const hide = el?.closest('[data-cursor="hide"]');
      const link = !hide && el?.closest("a, button, label, input, textarea");
      dot.classList.toggle("is-hidden", Boolean(hide));
      dot.classList.toggle("is-link", Boolean(link));
    };
    const tick = (_time: number, deltaMs: number) => {
      const f = Math.min(deltaMs / 16.7, 3);
      x += (mx - x) * 0.28 * f;
      y += (my - y) * 0.28 * f;
      dot.style.translate = `${x}px ${y}px`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      gsap.ticker.remove(tick);
      root.classList.remove("has-cursor");
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
