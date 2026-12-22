import { Fragment } from "react";

import { getPagePath, PAGES } from "~/config/pages";
import { EXTERNAL_LINKS } from "~/config/site";
import { useI18n } from "~/i18n";
import { isPlaceholderLink } from "~/lib/url";

import { SmartLink } from "./SmartLink";

type LinkKey = keyof typeof EXTERNAL_LINKS;

/** `[label](key)` for a link, or `**text**` for an emphasised keyword. */
const INLINE_PATTERN = /\[([^\]]+)\]\((\w+)\)|\*\*([^*]+)\*\*/g;

type Part = string | { label: string; href: string } | { strong: string };

/**
 * Renders dictionary text with light inline markup:
 * - `[label](key)`: a link, where `key` is a page id or an entry of `EXTERNAL_LINKS`. Links still set
 *   to "#" render as plain text, so a URL can be added later in `app/config/site.ts`
 *   without touching the copy.
 * - `**keyword**`: bold, for the few words a reader scanning the page should not miss.
 */
export function LinkedText({ text }: { text: string }) {
  const { localize } = useI18n();
  const parts: Part[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const [whole, label, key, strong] = match;
    parts.push(text.slice(lastIndex, match.index));
    if (strong !== undefined) {
      parts.push({ strong });
    } else {
      const page = PAGES.find(({ id }) => id === key);
      const externalHref = key in EXTERNAL_LINKS ? EXTERNAL_LINKS[key as LinkKey] : "#";
      const href = page ? localize(getPagePath(page.id)) : externalHref;
      parts.push(isPlaceholderLink(href) ? label : { label, href });
    }
    lastIndex = match.index + whole.length;
  }
  parts.push(text.slice(lastIndex));

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {typeof part === "string" ? (
            part
          ) : "strong" in part ? (
            <strong className="font-semibold text-brand-900 dark:text-white">{part.strong}</strong>
          ) : (
            <SmartLink
              href={part.href}
              className="font-medium text-brand-700 underline decoration-accent-400 decoration-2 underline-offset-4 transition-colors hover:text-accent-700 dark:text-accent-200 dark:hover:text-white"
            >
              {part.label}
            </SmartLink>
          )}
        </Fragment>
      ))}
    </>
  );
}
