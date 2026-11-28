import { navLinks, site } from "@/lib/content/sections";

/** Fixed top bar. It uses difference blending, so it reads on both the paper and the ink sections. */
export default function TopBar() {
  return (
    <header className="topbar">
      <a className="mono" href="#top">
        {site.role}
      </a>
      <span className="mono topbar__status">
        <i aria-hidden="true" />
        {site.availability}
      </span>
      <nav className="mono topbar__nav" aria-label="Sections">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
