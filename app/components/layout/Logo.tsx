import type { SVGProps } from "react";

import { SITE } from "~/config/site";
import { cn } from "~/lib/cn";

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

/** Small mark for header and footer: the study logo when configured, a placeholder capsule otherwise. */
export function Logo({ className }: { className?: string }) {
  if (SITE.logo) {
    // In dark mode a white tile keeps the navy emblem legible.
    return (
      <span className={cn("grid place-items-center rounded-lg dark:bg-white dark:p-0.5", className)}>
        <img src={assetUrl(SITE.logo)} alt="" className="size-full object-contain" />
      </span>
    );
  }
  return <PlaceholderMark className={className} />;
}

/**
 * Large logo slot for the home hero. Until `SITE.logo` is set it renders an
 * empty, clearly marked frame so the layout already reserves the space.
 */
export function HeroLogo({ className }: { className?: string }) {
  const frame = "grid aspect-square place-items-center rounded-full";

  if (SITE.logo) {
    return (
      <div
        className={cn(
          frame,
          "overflow-hidden bg-white p-1.5 shadow-2xl ring-1 shadow-black/30 ring-accent-300/40 ring-offset-8 ring-offset-transparent",
          className,
        )}
      >
        <img src={assetUrl(SITE.logo)} alt={`${SITE.name} logo`} className="size-full object-contain" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(frame, "border-2 border-dashed border-white/50 bg-white/5 text-white/70", className)}
    >
      <span className="text-sm font-semibold tracking-[0.3em] uppercase">Logo</span>
    </div>
  );
}

/** Placeholder mark (a stylised capsule). Replaced automatically once `SITE.logo` is set. */
function PlaceholderMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" {...props}>
      <rect width="32" height="32" rx="9" className="fill-brand-600 dark:fill-brand-500" />
      <g transform="rotate(-45 16 16)">
        <path d="M16 11.5h-5a4.5 4.5 0 0 0 0 9h5z" className="fill-brand-200" />
        <path d="M16 11.5h5a4.5 4.5 0 0 1 0 9h-5z" className="fill-white" />
      </g>
    </svg>
  );
}
