"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/lib/content/sections";
import { EASE, hasFinePointer } from "@/lib/motion";

export default function WorkIndex() {
  const previewRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  // The preview trails the cursor and tilts with its horizontal speed.
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || !hasFinePointer()) return;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let px = mx;
    let py = my;
    let tilt = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const tick = (_time: number, deltaMs: number) => {
      const f = Math.min(deltaMs / 16.7, 3);
      const dx = mx - px;
      px += dx * 0.13 * f;
      py += (my - py) * 0.13 * f;
      tilt += (Math.max(-14, Math.min(14, dx * 0.05)) - tilt) * 0.15 * f;
      preview.style.translate = `${px}px ${py}px`;
      preview.style.rotate = `${tilt}deg`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  const show = (i: number) => {
    if (!hasFinePointer()) return;
    setActive(i);
    gsap.to(innerRef.current, { scale: 1, opacity: 1, duration: 0.6, ease: EASE.out, overwrite: true });
  };
  const hide = () => {
    gsap.to(innerRef.current, { scale: 0.5, opacity: 0, duration: 0.45, ease: "power3.in", overwrite: true });
  };

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title" className="h2">
          Selected work
        </h2>
        <span className="mono">({String(projects.length).padStart(2, "0")})</span>
      </div>
      <Reveal y={60} stagger={0.07}>
        <ul className="work__list" onPointerLeave={hide}>
          {projects.map((project, i) => (
            <li key={project.slug} data-reveal>
              <a
                className="work-row"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hide"
                onPointerEnter={() => show(i)}
                onFocus={() => setActive(i)}
              >
                <span className="work-row__title">{project.title}</span>
                <span className="work-row__summary">{project.summary}</span>
                <span className="work-row__stack mono">{project.stack}</span>
                <span className="work-row__arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="work-row__thumb">
                  <Image src={project.image} alt="" fill sizes="100vw" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <div ref={previewRef} className="work-preview" aria-hidden="true">
        <div ref={innerRef} className="work-preview__inner">
          {projects.map((project, i) => (
            <Image
              key={project.slug}
              src={project.image}
              alt=""
              fill
              sizes="420px"
              className={i === active ? "is-on" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
