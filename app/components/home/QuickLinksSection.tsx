import type { ComponentType, SVGProps } from "react";

import {
  ArticleIcon,
  BookOpenIcon,
  ExternalIcon,
  GlobeIcon,
  HeartPulseIcon,
  StethoscopeIcon,
} from "~/components/ui/icons";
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
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Internal page id or external URL. */
  target: { page: Parameters<typeof getPagePath>[0] } | { url: string };
}

const QUICK_LINKS: QuickLink[] = [
  { id: "originalStudies", icon: BookOpenIcon, target: { url: EXTERNAL_LINKS.studyDocuments } },
  { id: "readPaper", icon: ArticleIcon, target: { url: EXTERNAL_LINKS.publication } },
  { id: "healthcareProfessionals", icon: StethoscopeIcon, target: { page: "healthcareProfessionals" } },
  { id: "patientsPublic", icon: HeartPulseIcon, target: { page: "patientsPublic" } },
  { id: "translations", icon: GlobeIcon, target: { url: EXTERNAL_LINKS.translations } },
];

/** Icon tiles leading to the main study resources and audience pages. */
export function QuickLinksSection() {
  const { t, localize } = useI18n();
  const copy = t.pages.home.quickLinks;

  return (
    <Section heading={copy.heading} hideHeading>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {QUICK_LINKS.map(({ id, icon: Icon, target }, index) => {
          const href = "page" in target ? localize(getPagePath(target.page)) : target.url;
          const isPlaceholder = isPlaceholderLink(href);

          return (
            <li
              key={id}
              className={cn(
                "reveal group relative flex flex-col items-center rounded-3xl border border-border bg-surface-raised px-6 py-8 text-center transition lg:col-span-2",
                // Centre the last row (2 tiles) under the first row (3 tiles) on large screens.
                index === 3 && "lg:col-start-2",
                !isPlaceholder && "hover:-translate-y-1 hover:border-brand-400 hover:shadow-xl",
              )}
            >
              <span
                className={cn(
                  "grid size-24 place-items-center rounded-3xl transition-colors",
                  isPlaceholder
                    ? "bg-surface-muted text-fg-muted"
                    : "bg-brand-50 text-brand-700 group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-900/60 dark:text-brand-200",
                )}
              >
                <Icon className="size-12" strokeWidth={1.4} />
              </span>

              <h3 className="mt-5 text-lg font-semibold">
                {isPlaceholder ? (
                  copy[id].title
                ) : (
                  <SmartLink href={href} className="after:absolute after:inset-0 after:rounded-3xl">
                    {copy[id].title}
                    {isExternalUrl(href) && <ExternalIcon className="ml-1.5 inline size-4 align-[-2px]" />}
                  </SmartLink>
                )}
              </h3>
              <p className="mt-2 text-sm text-fg-muted">{copy[id].description}</p>

              {isPlaceholder && (
                <span className="mt-4 rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-fg-muted">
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
