"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/content/sections";

export default function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Hide while scrolling down, show again on any scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (document.documentElement.classList.contains("is-locked")) return;
      setHidden(y > lastY && y > 140);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section crossing the middle of the screen.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const top = document.getElementById("top");
    const onScroll = () => {
      if (top && window.scrollY < top.offsetTop + window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`site-header${hidden ? " is-hidden" : ""}`}
      onPointerEnter={() => setHidden(false)}
      onFocus={() => setHidden(false)}
    >
      <a className="site-header__logo" href="#top">
        {site.name}
        <span>.</span>
      </a>
      <nav className="site-header__nav" aria-label="Sections">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={active === link.href.slice(1) ? "is-active" : undefined}
            aria-current={active === link.href.slice(1) ? "location" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="site-header__right">
        <span className="availability">
          <i aria-hidden="true" />
          {site.availability}
        </span>
        <a className="site-header__cta" href="#contact">
          Let's talk
        </a>
      </div>
    </header>
  );
}
