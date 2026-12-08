import { ClockIcon, ExternalIcon } from "~/components/ui/icons";
import { Section } from "~/components/ui/Section";
import { SmartLink } from "~/components/ui/SmartLink";
import { getPagePath } from "~/config/pages";
import { EXTERNAL_LINKS } from "~/config/site";
import { useI18n } from "~/i18n";
import type { QuickLinkId } from "~/i18n/types";
import { cn } from "~/lib/cn";
import { isExternalUrl, isPlaceholderLink } from "~/lib/url";

interface QuickLink {
  id: QuickLinkId;
  /** Illustration in /public/icons (transparent WebP). */
  image: string;
  /** Internal page id or external URL. */
  target: { page: Parameters<typeof getPagePath>[0] } | { url: string };
}

const QUICK_LINKS: QuickLink[] = [
  { id: "originalStudies", image: "icons/original-studies.webp", target: { url: EXTERNAL_LINKS.studyDocuments } },
  { id: "readPaper", image: "icons/read-paper.webp", target: { url: EXTERNAL_LINKS.publication } },
  {
    id: "healthcareProfessionals",
    image: "icons/healthcare-professionals.webp",
    target: { page: "healthcareProfessionals" },
  },
  { id: "patientsPublic", image: "icons/patients-public.webp", target: { page: "patientsPublic" } },
  { id: "translations", image: "icons/translations.webp", target: { url: EXTERNAL_LINKS.translations } },
];

/** Icon tiles leading to the main study resources and audience pages. */
export function QuickLinksSection() {
  const { t, localize } = useI18n();
  const copy = t.pages.home.quickLinks;

  return (
    <Section heading={copy.heading} hideHeading tone="muted">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {QUICK_LINKS.map(({ id, image, target }, index) => {
          const href = "page" in target ? localize(getPagePath(target.page)) : target.url;
          const isPlaceholder = isPlaceholderLink(href);

          return (
            <li
              key={id}
              className={cn(
                "reveal group relative flex flex-col items-center rounded-3xl border px-6 pt-6 pb-7 text-center transition duration-300 lg:col-span-2",
                // Centre the last row (2 tiles) under the first row (3 tiles) on large screens.
                index === 3 && "lg:col-start-2",
                isPlaceholder
                  ? "border-border/70 bg-surface-raised/60"
                  : "border-border bg-surface-raised hover:border-accent-300 hover:shadow-[0_24px_48px_-24px] hover:shadow-accent-600/45 dark:hover:border-accent-700",
              )}
            >
              {/* Transparent artwork; a white plate keeps the navy strokes legible in dark mode. */}
              <span
                className={cn(
                  "block w-full max-w-48 rounded-2xl sm:max-w-64 dark:bg-white dark:p-2",
                  isPlaceholder && "opacity-60 saturate-50",
                )}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${image}`}
                  alt=""
                  width={340}
                  height={270}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </span>

              <h3 className="mt-4 text-xl font-semibold text-brand-900 dark:text-white">
                {isPlaceholder ? (
                  copy[id].title
                ) : (
                  <SmartLink href={href} className="after:absolute after:inset-0 after:rounded-3xl">
                    {copy[id].title}
                    {isExternalUrl(href) && <ExternalIcon className="ml-1.5 inline size-4 align-[-2px]" />}
                  </SmartLink>
                )}
              </h3>
              <span
                aria-hidden="true"
                className={cn(
                  "mt-3 block h-px w-16 bg-gradient-to-r from-transparent via-accent-400 to-transparent transition-all duration-300",
                  !isPlaceholder && "group-hover:w-28",
                )}
              />
              <p className="mt-3 text-sm text-pretty text-fg-muted">{copy[id].description}</p>

              {isPlaceholder && (
                <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full border border-accent-200 bg-accent-50 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-accent-800 uppercase dark:border-accent-800 dark:bg-accent-900/40 dark:text-accent-200">
                  <ClockIcon className="size-3.5" />
                  {t.common.comingSoon}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
