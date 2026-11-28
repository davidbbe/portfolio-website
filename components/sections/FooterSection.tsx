import { site } from "@/lib/content/sections";

export default function FooterSection() {
  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <a href="#top">
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}
