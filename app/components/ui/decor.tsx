import { useId } from "react";

import { cn } from "~/lib/cn";

/**
 * Decorative motifs borrowed from the PATHOS logo: the teal "swoosh" under the
 * wordmark and the globe/orbit of the emblem. All are hidden from assistive tech.
 */

/** Tapered teal curve, as under the logo wordmark. */
export function Swoosh({ className }: { className?: string }) {
  // useId() output contains characters that break `url(#…)` references.
  const id = `swoosh-${useId().replace(/[^\w-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 400 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn("h-3.5 w-56", className)}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="var(--color-accent-400)" stopOpacity="0" />
          <stop offset=".5" stopColor="var(--color-accent-400)" />
          <stop offset="1" stopColor="var(--color-accent-400)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 23C110 -4 290 -4 400 23 290 13 110 13 0 23Z" fill={`url(#${id})`} />
    </svg>
  );
}

/** Wireframe globe with a teal orbit, used as a faint backdrop on navy bands. */
export function GlobeBackdrop({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none absolute", className)}
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <circle cx="200" cy="200" r="150" />
        <ellipse cx="200" cy="200" rx="50" ry="150" />
        <ellipse cx="200" cy="200" rx="100" ry="150" />
        <path d="M200 50v300M50 200h300" />
        <path d="M70 125h260M70 275h260M97 90h206M97 310h206" />
      </g>
      <ellipse
        cx="200"
        cy="250"
        rx="195"
        ry="52"
        transform="rotate(-12 200 250)"
        stroke="var(--color-accent-400)"
        strokeOpacity=".3"
        strokeWidth="2.5"
      />
    </svg>
  );
}
