"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import toast from "react-hot-toast";
import Magnetic from "@/components/ui/Magnetic";
import { contact, site, socialLinks } from "@/lib/content/sections";
import { EASE, prefersReducedMotion } from "@/lib/motion";
import { sendContactFormEmail } from "@/actions/sendEmail";

gsap.registerPlugin(ScrollTrigger);

type FormStatus = "idle" | "sending" | "success" | "error";

const STATUS_TEXT: Record<FormStatus, string> = {
  idle: "",
  sending: "Sending your message",
  success: "Message sent. I'll get back to you soon.",
  error: "Your message didn't send. Please try again.",
};

function ButtonLabel({ status }: { status: FormStatus }) {
  if (status === "sending") {
    return (
      <>
        <span className="send-btn__spinner" aria-hidden="true" />
        Sending
      </>
    );
  }
  if (status === "success") {
    return (
      <>
        <svg className="send-btn__check" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Sent
      </>
    );
  }
  if (status === "error") return <>Try again</>;
  return (
    <>
      Send
      <br />
      message
    </>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");

  // The page folds into ink as this section arrives, then the headline rises.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        section,
        { clipPath: "inset(9% 5% 0% 5% round 48px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "top 15%", scrub: true },
        },
      );
      gsap.from(".contact__title > span > span", {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.12,
        ease: EASE.out,
        scrollTrigger: { trigger: ".contact__title", start: "top 80%", once: true },
      });
      gsap.from(".contact__grid > *", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: EASE.out,
        scrollTrigger: { trigger: ".contact__grid", start: "top 85%", once: true },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  const handleSubmit = useCallback(async (formData: FormData) => {
    setStatus("sending");
    const { error } = await sendContactFormEmail(formData);
    if (error) {
      setStatus("error");
      toast.error(error);
      setTimeout(() => setStatus("idle"), 2400);
      return;
    }
    setStatus("success");
    formRef.current?.reset();
    setTimeout(() => setStatus("idle"), 3000);
  }, []);

  const isDisabled = status === "sending" || status === "success";

  return (
    <section ref={sectionRef} id="contact" className="contact" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow mono">{contact.eyebrow}</p>
        <h2 id="contact-title" className="contact__title">
          <span>
            <span>{contact.title}</span>
          </span>
          <span>
            <span>
              <em>{contact.titleAccent}</em>
            </span>
          </span>
        </h2>

        <div className="contact__grid">
          <div className="contact__aside">
            <p className="contact__body">{contact.body}</p>
            <ul className="contact__links mono">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form ref={formRef} className="contact-form" action={handleSubmit}>
            <div className="field">
              <label className="mono" htmlFor="contact-email">
                Your email
              </label>
              <input
                id="contact-email"
                name="senderEmail"
                type="email"
                required
                maxLength={500}
                placeholder="you@company.com"
                autoComplete="email"
                disabled={isDisabled}
              />
            </div>
            <div className="field">
              <label className="mono" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={5000}
                rows={5}
                placeholder="What are you building, and when do you need it?"
                disabled={isDisabled}
              />
            </div>
            <div className="contact-form__foot">
              <p className="mono">Replies come straight to your inbox.</p>
              <Magnetic>
                <button type="submit" className={`send-btn is-${status}`} disabled={isDisabled}>
                  <span data-magnet-label className="send-btn__label">
                    <ButtonLabel status={status} />
                  </span>
                </button>
              </Magnetic>
            </div>
            <p className="sr-only" aria-live="polite">
              {STATUS_TEXT[status]}
            </p>
          </form>
        </div>
      </div>

      <footer className="contact__foot mono">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
