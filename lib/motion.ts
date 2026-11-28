/**
 * One motion vocabulary for the whole site. CSS uses the matching `--ease` token in styles/site.css.
 */
export const EASE = {
  out: "expo.out",
  inOut: "expo.inOut",
  in: "power2.in",
  spring: "elastic.out(1, 0.35)",
} as const;

export const DURATION = {
  fast: 0.45,
  base: 1,
  slow: 1.3,
} as const;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function hasFinePointer(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}
