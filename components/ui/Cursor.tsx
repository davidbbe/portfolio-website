"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { hasFinePointer } from "@/lib/motion";

/**
 * A small dot that trails the pointer. Over anything with `data-cursor="Label"` it grows into a
 * labelled bubble. Mouse and trackpad only; touch devices keep the native behaviour.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("View");

  useEffect(() => {
    if (!hasFinePointer()) return;
    const root = document.documentElement;
    const dot = dotRef.current;
    const bubble = bubbleRef.current;
    if (!dot || !bubble) return;
    root.classList.add("has-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx, dy = my, bx = mx, by = my;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      root.classList.toggle("cursor-active", Boolean(target));
      if (target?.dataset.cursor) setLabel(target.dataset.cursor);
    };
    const onLeave = () => root.classList.remove("cursor-active");
    const tick = () => {
      dx += (mx - dx) * 0.35;
      dy += (my - dy) * 0.35;
      bx += (mx - bx) * 0.16;
      by += (my - by) * 0.16;
      dot.style.translate = `${dx}px ${dy}px`;
      bubble.style.translate = `${bx}px ${by}px`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
      root.classList.remove("has-cursor", "cursor-active");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={bubbleRef} className="cursor-bubble" aria-hidden="true">
        {label}
      </div>
    </>
  );
}
