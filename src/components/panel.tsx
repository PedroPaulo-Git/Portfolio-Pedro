import type { ReactNode } from "react";

/**
 * The stacked, rounded-bottom panels from the original portfolio.
 * Each panel tucks under the previous one (negative top margin + lower z-index),
 * alternating the dotted canvas with plain surfaces.
 */
export function Panel({
  id,
  tone,
  z,
  children,
  className = "",
  labelledBy,
}: {
  id?: string;
  tone: "dots" | "plain" | "soft";
  z: number;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  const bg = tone === "dots" ? "bg-dots" : tone === "plain" ? "bg-panel" : "bg-panel-soft";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      style={{ zIndex: z }}
      className={`relative -mt-20 rounded-b-[48px] border-b border-line pt-20 first:mt-0 sm:rounded-b-[90px] ${bg} ${className}`}
    >
      {children}
    </section>
  );
}

/** Thin fading rule with a tilted pill in the middle ("Serviços" divider from the old site). */
export function PillDivider({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto flex max-w-4xl justify-center">
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-fg-soft/60 to-transparent"
      />
      <span className="relative -rotate-12 rounded-full bg-pill px-7 py-2.5 text-xs text-muted shadow-soft lg:text-sm">
        {children}
      </span>
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-line bg-panel-soft px-2 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </li>
  );
}
