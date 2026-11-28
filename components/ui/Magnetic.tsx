"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { EASE, hasFinePointer } from "@/lib/motion";

type MagneticProps = {
  children: React.ReactNode;
  /** How far the element follows the pointer (0–1). */
  strength?: number;
  className?: string;
};

/**
 * Pulls its child toward the pointer while the pointer is near, then springs back.
 * An element inside the child marked `data-magnet-label` moves a little less, for depth.
 */
export default function Magnetic({ children, strength = 0.38, className }: MagneticProps) {
  const zoneRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const zone = zoneRef.current;
    const target = zone?.firstElementChild as HTMLElement | null;
    if (!zone || !target || !hasFinePointer()) return;
    const label = target.querySelector<HTMLElement>("[data-magnet-label]");

    const onMove = (e: PointerEvent) => {
      const r = target.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(target, { x: x * strength, y: y * strength, duration: 0.6, ease: "power3.out" });
      if (label) gsap.to(label, { x: x * strength * 0.45, y: y * strength * 0.45, duration: 0.6, ease: "power3.out" });
    };
    const onLeave = () => {
      gsap.to([target, label].filter(Boolean), { x: 0, y: 0, duration: 1.1, ease: EASE.spring });
    };
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([target, label].filter(Boolean));
    };
  }, [strength]);

  return (
    <span ref={zoneRef} className={className ? `magnet-zone ${className}` : "magnet-zone"}>
      {children}
    </span>
  );
}
