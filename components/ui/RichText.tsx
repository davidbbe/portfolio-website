import { Fragment } from "react";
import type { RichSegment } from "@/lib/content/sections";

/** Renders text runs, setting accent runs in the serif italic. */
export default function RichText({ segments }: { segments: readonly RichSegment[] }) {
  return (
    <>
      {segments.map((segment, i) =>
        segment.accent ? <em key={i}>{segment.text}</em> : <Fragment key={i}>{segment.text}</Fragment>,
      )}
    </>
  );
}
