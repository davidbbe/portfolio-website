"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/content/sections";
import { getLenis } from "@/hooks/useSmoothScroll";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import CaseStudy from "./CaseStudy";

gsap.registerPlugin(ScrollTrigger);

type Transition = "open" | "swap" | null;

/** A fixed copy of a project image, used to carry the picture between the card and the case study. */
function createFlipClone(src: string) {
  const el = document.createElement("div");
  el.className = "flip-clone";
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  el.appendChild(img);
  document.body.appendChild(el);
  return el;
}

/** Freezes the page behind the case study: no scrolling, and nothing behind it can take focus. */
function lockPage(locked: boolean) {
  document.documentElement.classList.toggle("is-locked", locked);
  const content = document.getElementById("site-content");
  if (content) content.inert = locked;
  const lenis = getLenis();
  if (locked) lenis?.stop();
  else lenis?.start();
}

export default function WorkGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const caseRef = useRef<HTMLDivElement>(null);
  const caseHeroRef = useRef<HTMLDivElement>(null);
  const caseBodyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const transition = useRef<Transition>(null);
  const busy = useRef(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  /* ── pinned horizontal gallery ── */
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const reduce = prefersReducedMotion();
    const cards = cardRefs.current.filter((c): c is HTMLButtonElement => Boolean(c));

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance() * 1.15}`,
          pin: true,
          scrub: reduce ? true : 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
            if (counterRef.current) {
              const n = Math.round(self.progress * (cards.length - 1)) + 1;
              counterRef.current.textContent = String(n).padStart(2, "0");
            }
          },
        },
      });
      triggerRef.current = tween.scrollTrigger ?? null;
    }, section);

    // The card nearest the centre grows; the others shrink and dim. Images drift for parallax.
    const focusCards = () => {
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const mid = window.innerWidth / 2;
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const d = (r.left + r.width / 2 - mid) / window.innerWidth;
        const a = Math.min(Math.abs(d) * 1.6, 1);
        card.style.opacity = (1 - a * 0.45).toFixed(3);
        if (reduce) return;
        card.style.scale = (1 - a * 0.14).toFixed(4);
        const media = card.firstElementChild as HTMLElement | null;
        if (media) media.style.transform = `translateX(${(-d * 9).toFixed(2)}%)`;
      });
    };
    gsap.ticker.add(focusCards);

    return () => {
      gsap.ticker.remove(focusCards);
      triggerRef.current = null;
      ctx.revert();
    };
  }, []);

  /** Keyboard users tabbing to an off-screen card: scroll the page so the gallery brings it to the centre. */
  const bringIntoView = useCallback((i: number) => {
    const st = triggerRef.current;
    const card = cardRefs.current[i];
    const section = sectionRef.current;
    if (!st || !card || !section || openIndex !== null) return;
    section.scrollLeft = 0;
    const r = card.getBoundingClientRect();
    if (r.left >= 0 && r.right <= window.innerWidth) return;
    const y = st.start + (st.end - st.start) * (i / (projects.length - 1));
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y });
  }, [openIndex]);

  /* ── case study ── */
  const openCase = useCallback((i: number) => {
    if (busy.current) return;
    transition.current = "open";
    lockPage(true);
    document.documentElement.classList.remove("cursor-active");
    setOpenIndex(i);
  }, []);

  useLayoutEffect(() => {
    if (openIndex === null) return;
    const kind = transition.current;
    transition.current = null;
    const overlay = caseRef.current;
    const hero = caseHeroRef.current;
    const body = caseBodyRef.current;
    if (!overlay || !hero || !body) return;
    if (kind === "open") {
      overlay.scrollTop = 0;
      closeRef.current?.focus({ preventScroll: true });
    }
    if (!kind || prefersReducedMotion()) return;

    busy.current = true;
    const items = Array.from(body.children);
    const done = () => {
      busy.current = false;
    };

    if (kind === "swap") {
      gsap
        .timeline({ onComplete: done })
        .fromTo(hero.querySelector("img"), { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 1.2, ease: EASE.out })
        .fromTo(items, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: DURATION.base, stagger: 0.06, ease: EASE.out }, 0.15);
      return;
    }

    const card = cardRefs.current[openIndex];
    if (!card) return done();
    const from = card.getBoundingClientRect();
    const to = hero.getBoundingClientRect();
    const clone = createFlipClone(projects[openIndex].image);
    gsap.set(overlay, { opacity: 0 });
    gsap.set(clone, { left: from.left, top: from.top, width: from.width, height: from.height, borderRadius: 22 });
    gsap
      .timeline({ onComplete: done })
      .to(clone, { left: to.left, top: to.top, width: to.width, height: to.height, borderRadius: 0, duration: 1.05, ease: EASE.inOut })
      .to(overlay, { opacity: 1, duration: 0.25 }, 0.85)
      .add(() => clone.remove())
      .from(items, { y: 60, opacity: 0, duration: 1.1, stagger: 0.07, ease: EASE.out }, 0.8)
      .fromTo(closeRef.current, { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(2)" }, 0.9);
  }, [openIndex]);

  const closeCase = useCallback(() => {
    if (openIndex === null || busy.current) return;
    const i = openIndex;
    const finish = () => {
      setOpenIndex(null);
      lockPage(false);
      busy.current = false;
      cardRefs.current[i]?.focus({ preventScroll: true });
    };
    const overlay = caseRef.current;
    const hero = caseHeroRef.current;
    const card = cardRefs.current[i];
    if (prefersReducedMotion() || !overlay || !hero || !card) return finish();

    busy.current = true;
    const from = hero.getBoundingClientRect();
    const to = card.getBoundingClientRect();
    const clone = createFlipClone(projects[i].image);
    gsap.set(clone, { left: from.left, top: from.top, width: from.width, height: from.height, borderRadius: 0 });
    gsap
      .timeline({
        onComplete: () => {
          clone.remove();
          finish();
        },
      })
      .to(overlay, { opacity: 0, duration: 0.3 }, 0)
      .to(clone, { left: to.left, top: to.top, width: to.width, height: to.height, borderRadius: 22, duration: 0.95, ease: EASE.inOut }, 0);
  }, [openIndex]);

  const nextCase = useCallback(() => {
    if (openIndex === null || busy.current) return;
    const n = (openIndex + 1) % projects.length;
    const advance = () => {
      transition.current = "swap";
      caseRef.current?.scrollTo({ top: 0 });
      setOpenIndex(n);
    };
    if (prefersReducedMotion()) return advance();
    busy.current = true;
    const leaving = [caseHeroRef.current?.querySelector("img"), ...Array.from(caseBodyRef.current?.children ?? [])];
    gsap.to(leaving.filter(Boolean), {
      opacity: 0,
      y: -30,
      duration: DURATION.fast,
      stagger: 0.03,
      ease: EASE.in,
      onComplete: advance,
    });
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCase();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, closeCase]);

  const total = String(projects.length).padStart(2, "0");

  return (
    <section ref={sectionRef} id="work" className="gallery" aria-labelledby="work-title">
      <div className="gallery__head">
        <h2 id="work-title">Selected work</h2>
        <span className="gallery__counter" aria-hidden="true">
          <b ref={counterRef}>01</b> / {total}
        </span>
      </div>

      <div ref={trackRef} className="gallery__track">
        {projects.map((project, i) => (
          <button
            key={project.slug}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            type="button"
            className="work-card"
            data-cursor="View case"
            aria-label={`Open case study: ${project.title}`}
            onClick={() => openCase(i)}
            onFocus={() => bringIntoView(i)}
          >
            <span className="work-card__media">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 820px) 100vw, 75vw"
                priority={i === 0}
              />
            </span>
            <span className="work-card__info">
              <span>
                <span className="eyebrow">{project.kind}</span>
                <span className="work-card__title">{project.title}</span>
              </span>
              <span className={project.accentChip ? "chip chip--accent" : "chip"}>{project.chip}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="gallery__progress" aria-hidden="true">
        <i ref={progressRef} />
      </div>

      {openIndex !== null &&
        createPortal(
          <CaseStudy
            project={projects[openIndex]}
            nextTitle={projects[(openIndex + 1) % projects.length].title}
            onClose={closeCase}
            onNext={nextCase}
            rootRef={caseRef}
            heroRef={caseHeroRef}
            bodyRef={caseBodyRef}
            closeRef={closeRef}
          />,
          document.body,
        )}
    </section>
  );
}
