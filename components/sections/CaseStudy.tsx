"use client";

import Image from "next/image";
import type { Project } from "@/lib/content/sections";

type CaseStudyProps = {
  project: Project;
  nextTitle: string;
  onClose: () => void;
  onNext: () => void;
  rootRef: React.RefObject<HTMLDivElement | null>;
  heroRef: React.RefObject<HTMLDivElement | null>;
  bodyRef: React.RefObject<HTMLDivElement | null>;
  closeRef: React.RefObject<HTMLButtonElement | null>;
};

/** Full-screen case study. Open, close and next transitions are driven by WorkGallery. */
export default function CaseStudy({
  project,
  nextTitle,
  onClose,
  onNext,
  rootRef,
  heroRef,
  bodyRef,
  closeRef,
}: CaseStudyProps) {
  return (
    <div
      ref={rootRef}
      className="case"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      data-lenis-prevent
    >
      <button
        ref={closeRef}
        type="button"
        className="case__close"
        onClick={onClose}
        aria-label="Close case study"
      >
        <span aria-hidden="true">✕</span>
      </button>

      <div ref={heroRef} className="case__hero">
        <Image
          key={project.slug}
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div ref={bodyRef} className="case__body">
        <div className="case__title">
          <div>
            <span className="eyebrow">{project.kind}</span>
            <h2 id="case-title">{project.title}</h2>
          </div>
          <a className="case__visit" href={project.url} target="_blank" rel="noopener noreferrer">
            Visit live site <span aria-hidden="true">↗</span>
          </a>
        </div>

        <dl className="case__meta">
          <div>
            <dt className="eyebrow">Role</dt>
            <dd>Design and development</dd>
          </div>
          <div>
            <dt className="eyebrow">Platform</dt>
            <dd>{project.platform}</dd>
          </div>
          <div>
            <dt className="eyebrow">Highlight</dt>
            <dd>{project.highlight}</dd>
          </div>
        </dl>

        <div className="case__cols">
          <section>
            <h3>What it does</h3>
            <p>{project.what}</p>
          </section>
          <section>
            <h3>What I built</h3>
            <p>{project.built}</p>
          </section>
        </div>

        <div>
          <h3 className="eyebrow case__stack-title">Stack</h3>
          <ul className="tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <button type="button" className="case__next" onClick={onNext}>
          <span>
            <small>Next project</small>
            <span>{nextTitle}</span>
          </span>
          <span className="case__arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
