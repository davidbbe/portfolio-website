import { site } from "@/lib/content/sections";

/**
 * Opening counter (000 → 100) that wipes away to reveal the hero. Pure CSS, so it never waits on
 * JavaScript and can't get stuck; it is skipped entirely for reduced-motion visitors.
 */
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <span className="loader__count" />
      <span className="loader__label mono">{site.name} / Portfolio</span>
    </div>
  );
}
