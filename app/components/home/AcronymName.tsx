import { Fragment } from "react";

/** Splits "[P]rophylactic [A]ntibiotics" into plain and highlighted parts. */
function parseExpansion(expansion: string): Array<{ text: string; highlighted: boolean }> {
  return expansion
    .split(/(\[[^\]]+\])/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("[") ? { text: part.slice(1, -1), highlighted: true } : { text: part, highlighted: false },
    );
}

/** Renders the study's full name with the letters forming the acronym highlighted. */
export function AcronymName({ expansion }: { expansion: string }) {
  return (
    <>
      {parseExpansion(expansion).map((part, index) => (
        <Fragment key={index}>
          {part.highlighted ? <span className="font-semibold text-accent-300">{part.text}</span> : part.text}
        </Fragment>
      ))}
    </>
  );
}
