"use client";

import { Fragment, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";
import portrait from "@/public/images/about-portrait.jpg";
import { about } from "@/lib/content/sections";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/** Splits each run into word spans so they can light up one by one; accent runs stay in <em>. */
function Words() {
  return (
    <>
      {about.statement.map((segment, si) => {
        const parts = segment.text
          .split(/(\s+)/)
          .filter(Boolean)
          .map((part, pi) =>
            /^\s+$/.test(part) ? (
              <Fragment key={pi}>{part}</Fragment>
            ) : (
              <span key={pi} className="statement__word">
                {part}
              </span>
            ),
          );
        return segment.accent ? <em key={si}>{parts}</em> : <Fragment key={si}>{parts}</Fragment>;
      })}
    </>
  );
}

export default function AboutSection() {
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        text.querySelectorAll(".statement__word"),
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: text, start: "top 82%", end: "bottom 50%", scrub: true },
        },
      );
    }, text);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="statement" aria-labelledby="about-title">
      <figure className="statement__portrait">
        <div className="statement__portrait-frame">
          <Image
            src={portrait}
            alt="David Beauchamp sitting on a stool with a laptop on his knee"
            fill
            sizes="(max-width: 760px) 360px, 440px"
            placeholder="blur"
          />
        </div>
      </figure>
      <div className="statement__body">
        <h2 id="about-title" className="eyebrow mono">
          {about.eyebrow}
        </h2>
        <p ref={textRef} className="statement__text">
          <Words />
        </p>
        <Reveal className="statement__cols">
          {about.columns.map((col) => (
            <div key={col.label} data-reveal>
              <span className="mono">{col.label}</span>
              <p>{col.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
