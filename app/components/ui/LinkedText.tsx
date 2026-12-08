import { Fragment } from "react";

import { EXTERNAL_LINKS } from "~/config/site";
import { isPlaceholderLink } from "~/lib/url";

import { SmartLink } from "./SmartLink";

type LinkKey = keyof typeof EXTERNAL_LINKS;

const LINK_PATTERN = /\[([^\]]+)\]\((\w+)\)/g;

/**
 * Renders dictionary text with inline links written as `[label](key)`, where
 * `key` is an entry of `EXTERNAL_LINKS`. Links still set to "#" render as plain text,
 * so a URL can be added later in `app/config/site.ts` without touching the copy.
 */
export function LinkedText({ text }: { text: string }) {
  const parts: Array<string | { label: string; href: string }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, key] = match;
    parts.push(text.slice(lastIndex, match.index));
    const href = key in EXTERNAL_LINKS ? EXTERNAL_LINKS[key as LinkKey] : "#";
    parts.push(isPlaceholderLink(href) ? label : { label, href });
    lastIndex = match.index + whole.length;
  }
  parts.push(text.slice(lastIndex));

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {typeof part === "string" ? (
            part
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
