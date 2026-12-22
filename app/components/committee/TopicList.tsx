import { LinkedText } from "~/components/ui/LinkedText";

/** Short titled texts side by side, each marked by a teal rule. */
export function TopicList({ items }: { items: ReadonlyArray<{ title: string; description: string }> }) {
  return (
    <ul className="grid gap-8 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="reveal border-l-2 border-accent-400 pl-5">
          <h3 className="text-xl font-semibold text-brand-900 dark:text-white">{item.title}</h3>
          <p className="mt-2 text-pretty text-fg-muted">
            <LinkedText text={item.description} />
          </p>
        </li>
      ))}
    </ul>
  );
}
