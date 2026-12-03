import type { ReactNode } from "react";

/** Turns `**foo**` segments in localized copy into <strong> nodes. */
export function renderInlineStrong(text: string): ReactNode {
  return text
    .split(/\*\*([^*]+)\*\*/g)
    .map((part, idx) =>
      idx % 2 === 1 ? <strong key={idx}>{part}</strong> : part,
    );
}
