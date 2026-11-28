import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { hero, projects } from "@/lib/content/sections";

/** Every headline word with its running index, so the CSS reveal can stagger across segments. */
const words = hero.headline.flatMap((segment) =>
  segment.text.split(" ").map((word) => ({ word, soft: Boolean(segment.soft) })),
);

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="eyebrow hero__fade">{hero.eyebrow}</span>
      <h1 id="hero-title" className="hero__title">
        {words.map(({ word, soft }, i) => (
          <Fragment key={`${word}-${i}`}>
            <span className={soft ? "hero__word is-soft" : "hero__word"}>
              <span style={{ "--i": i } as CSSProperties}>{word}</span>
            </span>{" "}
          </Fragment>
        ))}
      </h1>
      <div className="hero__row hero__fade">
        <a className="hero__fan" href="#work">
          <span className="hero__thumbs">
            {projects.map((project, i) => (
              <Image
                key={project.slug}
                src={project.image}
                alt=""
                width={76}
                height={50}
                sizes="76px"
                priority={i < 2}
              />
            ))}
          </span>
          <span className="hero__hint">{hero.browseHint}</span>
        </a>
        <span className="hero__stack">{hero.stackLine}</span>
      </div>
    </section>
  );
}
