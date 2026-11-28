"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";
import { faqItems } from "@/lib/content/sections";

/** Turns `[label](https://…)` in an answer into a real link. */
function renderAnswer(text: string) {
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/g);
  if (parts.length === 1) return text;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) out.push(parts[i]);
    if (parts[i + 1] && parts[i + 2]) {
      out.push(
        <a key={i} href={parts[i + 2]} target="_blank" rel="noopener noreferrer">
          {parts[i + 1]}
        </a>,
      );
    }
  }
  return out;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="section-head">
        <h2 id="faq-title" className="h2">
          Questions
        </h2>
        <span className="mono">({String(faqItems.length).padStart(2, "0")})</span>
      </div>

      <Reveal y={50} stagger={0.07}>
        <ul
          className="faq__list"
          // Answers change the page height; keep the scroll-linked animations below in sync.
          onTransitionEnd={(e) => {
            if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh();
          }}
        >
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={item.question} className={isOpen ? "faq-item is-open" : "faq-item"} data-reveal>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  className="faq-item__answer"
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen}
                >
                  <div className="faq-item__inner">
                    <p>{renderAnswer(item.answer)}</p>
                    {item.image && (
                      <Image
                        className="faq-item__image"
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        sizes="(max-width: 760px) 100vw, 720px"
                      />
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <p className="faq__more mono">
        Something else? <a href="#contact">Ask me directly ↓</a>
      </p>
    </section>
  );
}
