"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RichText from "@/components/ui/RichText";
import portrait from "@/public/images/hero-portrait.jpg";
import { hero } from "@/lib/content/sections";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/** Resting width and weight of each letter; the cursor pushes nearby letters toward 112 / 900. */
const BASE = { w: 82, g: 560 };
const PEAK = { w: 112, g: 900 };

const lines = [hero.firstName, hero.lastName].map((word) => word.toUpperCase());
const lineStarts = lines.map((_, i) => lines.slice(0, i).join("").length);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const name = nameRef.current;
    if (!section || !name || prefersReducedMotion()) return;

    // Lines drift apart and the details fade as the hero scrolls away.
    const ctx = gsap.context(() => {
      const scrub = { trigger: section, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-line='0']", { xPercent: -9, ease: "none", scrollTrigger: scrub });
      gsap.to("[data-line='1']", { xPercent: 7, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero__lede, .hero__foot", { opacity: 0, y: -40, ease: "none", scrollTrigger: { ...scrub, end: "60% top" } });
      // The portrait holds still while the page scrolls up over it, dimming as it goes.
      gsap.to(".hero__bg", {
        y: () => section.offsetHeight,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: { ...scrub, invalidateOnRefresh: true },
      });
    }, section);

    if (!hasFinePointer()) return () => ctx.revert();

    // Variable-font proximity: letters near the cursor widen and get heavier.
    const letters = Array.from(name.querySelectorAll<HTMLElement>(".hero__letter"));
    const state = letters.map(() => ({ ...BASE }));
    let mx = -9999;
    let my = -9999;
    let ready = false;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    // Wait for the intro to finish so the CSS animation and the proximity effect don't fight.
    const last = letters[letters.length - 1];
    const onIntroEnd = () => {
      ready = true;
    };
    last?.addEventListener("animationend", onIntroEnd, { once: true });
    const fallback = window.setTimeout(onIntroEnd, 4000);

    const tick = () => {
      if (!ready || window.scrollY > window.innerHeight) return;
      const reach = parseFloat(getComputedStyle(name).fontSize) * 1.25;
      letters.forEach((letter, i) => {
        const r = letter.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - mx, (r.top + r.height / 2 - my) * 1.3);
        const t = Math.max(0, 1 - d / reach);
        const e = t * t * (3 - 2 * t);
        const s = state[i];
        s.w += (BASE.w + (PEAK.w - BASE.w) * e - s.w) * 0.12;
        s.g += (BASE.g + (PEAK.g - BASE.g) * e - s.g) * 0.12;
        letter.style.setProperty("--w", s.w.toFixed(2));
        letter.style.setProperty("--g", s.g.toFixed(1));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      last?.removeEventListener("animationend", onIntroEnd);
      window.clearTimeout(fallback);
      gsap.ticker.remove(tick);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero" aria-label="Introduction">
      <div className="hero__bg" aria-hidden="true">
        <Image src={portrait} alt="" fill preload sizes="100vw" placeholder="blur" />
      </div>
      <div className="hero__top">
        <h1 ref={nameRef} className="hero__name" aria-label={`${hero.firstName} ${hero.lastName}`}>
          {lines.map((line, li) => (
            <span key={line} className="hero__line" data-line={li} aria-hidden="true">
              {Array.from(line).map((char, ci) => (
                <span
                  key={ci}
                  className="hero__letter"
                  style={{ "--i": lineStarts[li] + ci } as CSSProperties}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero__lede">
          <span>
            <RichText segments={hero.lede} />
          </span>
        </p>
      </div>
      <div className="hero__foot">
        <span className="mono">{hero.stackLine}</span>
        <a className="scroll-cue mono" href="#about">
          Scroll <span aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
