import type { ComponentType, SVGProps } from "react";

import { Container } from "~/components/ui/Container";
import { LinkedText } from "~/components/ui/LinkedText";
import { useI18n } from "~/i18n";
import type { TextSection } from "~/i18n/types";
import { slugify } from "~/lib/slug";

/** An icon component, or the path (in /public) of an illustrated icon image. */
export type SectionIcon = ComponentType<SVGProps<SVGSVGElement>> | string;

interface ContentSectionsProps {
  sections: TextSection[];
  /** Optional icon per section, by position (language-independent). */
  icons?: readonly SectionIcon[];
}

/**
 * Long-form text sections with a sticky "on this page" index on large screens.
 * Bullet lists (criteria, key facts) are shown in a highlighted panel.
 */
export function ContentSections({ sections, icons = [] }: ContentSectionsProps) {
  const { t } = useI18n();
  const withIds = sections.map((section) => ({ ...section, id: slugify(section.heading) }));
  const showIndex = withIds.length > 2;

  return (
    <Container className="py-16 sm:py-20">
      <div className={showIndex ? "lg:grid lg:grid-cols-[15rem_1fr] lg:gap-16" : undefined}>
        {showIndex && (
          <nav aria-label={t.common.onThisPage} className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent-700 uppercase dark:text-accent-300">
                {t.common.onThisPage}
              </p>
              <ol className="mt-4 space-y-1 border-l border-border">
                {withIds.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-fg-muted transition-colors hover:border-accent-400 hover:text-brand-900 dark:hover:text-white"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}

        <div className="max-w-3xl space-y-14">
          {withIds.map((section, index) => {
            const Icon = icons[index];
            return (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="reveal">
                <h2
                  id={`${section.id}-heading`}
                  className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl dark:text-white"
                >
                  {typeof Icon === "string" ? (
                    // Illustrated icon shown as supplied; in dark mode a white plate keeps the navy strokes legible.
                    <img
                      src={`${import.meta.env.BASE_URL}${Icon.replace(/^\//, "")}`}
                      alt=""
                      width={192}
                      height={192}
                      loading="lazy"
                      className="size-16 shrink-0 object-contain sm:size-20 dark:rounded-2xl dark:bg-white dark:p-1.5"
                    />
                  ) : (
                    Icon && (
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent-200 to-accent-300 text-brand-900 shadow-sm ring-2 ring-brand-800/15 ring-offset-2 ring-offset-surface">
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                    )
                  )}
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed text-fg-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      <LinkedText text={paragraph} />
                    </p>
                  ))}
                  {section.items && (
                    <ul className="space-y-3 rounded-2xl border border-accent-200 bg-accent-50/60 p-5 sm:p-6 dark:border-accent-800 dark:bg-accent-900/20">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3 text-fg">
                          <span className="mt-2.5 size-2 shrink-0 rounded-full bg-accent-500" aria-hidden="true" />
                          <span>
                            <LinkedText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </Container>
  );
}
