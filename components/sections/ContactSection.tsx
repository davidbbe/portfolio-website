"use client";

import { useCallback, useRef, useState } from "react";
import toast from "react-hot-toast";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import { contact, socialLinks } from "@/lib/content/sections";
import { sendContactFormEmail } from "@/actions/sendEmail";

type FormStatus = "idle" | "sending" | "success" | "error";

const STATUS_TEXT: Record<FormStatus, string> = {
  idle: "",
  sending: "Sending your message",
  success: "Message sent. I'll get back to you soon.",
  error: "Your message didn't send. Please try again.",
};

function ButtonContent({ status }: { status: FormStatus }) {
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
        <svg className="send-btn__check" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Message sent
      </>
    );
  }
  if (status === "error") return <>Try again</>;
  return (
    <>
      Send message <span aria-hidden="true">↗</span>
    </>
  );
}

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const formRef = useRef<HTMLFormElement>(null);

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
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <Reveal className="contact__grid">
        <div className="contact__intro">
          <span className="eyebrow" data-reveal>
            {contact.eyebrow}
          </span>
          <h2 id="contact-title" className="contact__title" data-reveal>
            {contact.title} <span>{contact.titleSoft}</span>
          </h2>
          <p className="contact__body" data-reveal>
            {contact.body}
          </p>
          <ul className="contact__links" data-reveal>
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form ref={formRef} className="contact-form" action={handleSubmit} data-reveal>
          <div className="field">
            <label htmlFor="contact-email">Your email</label>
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
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              required
              maxLength={5000}
              rows={6}
              placeholder="What are you building, and when do you need it?"
              disabled={isDisabled}
            />
          </div>
          <div className="contact-form__foot">
            <p className="contact-form__note">Replies come straight to your inbox.</p>
            <Magnetic>
              <button type="submit" className={`send-btn is-${status}`} disabled={isDisabled}>
                <span data-magnet-label className="send-btn__label">
                  <ButtonContent status={status} />
                </span>
              </button>
            </Magnetic>
          </div>
          <p className="sr-only" aria-live="polite">
            {STATUS_TEXT[status]}
          </p>
        </form>
      </Reveal>
    </section>
  );
}
