import Reveal from "@/components/ui/Reveal";
import { about } from "@/lib/content/sections";

export default function AboutSection() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <Reveal className="about__grid">
        <div data-reveal>
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 id="about-title" className="about__title">
            {about.heading} <em>{about.headingAccent}</em>
          </h2>
        </div>
        <div>
          <p data-reveal className="about__body">
            {about.body}
          </p>
          <ul className="capabilities">
            {about.capabilities.map((cap) => (
              <li key={cap.label} data-reveal>
                <span>{cap.label}</span>
                <span>{cap.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
