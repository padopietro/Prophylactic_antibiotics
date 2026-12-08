import { Section } from "~/components/ui/Section";
import { useI18n } from "~/i18n";
import { cn } from "~/lib/cn";

/** Study design as a timeline: vertical on small screens, horizontal from `lg`. */
export function StudyDesignSection() {
  const { t } = useI18n();
  const { design } = t.pages.home;
  const lastIndex = design.steps.length - 1;

  return (
    <Section heading={design.heading} intro={design.intro}>
      <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
        {design.steps.map((step, index) => (
          <li key={step.title} className="reveal relative pl-16 lg:pt-16 lg:pl-0">
            {/* Connector to the next step */}
            {index < lastIndex && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-12 -bottom-10 left-[1.4rem] w-px bg-accent-300 dark:bg-accent-800",
                  "lg:top-[1.4rem] lg:right-[-2rem] lg:bottom-auto lg:left-14 lg:h-px lg:w-auto",
                )}
              />
            )}
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 grid size-11 place-items-center rounded-full border-2 border-accent-400 bg-surface font-serif text-lg font-semibold text-brand-800 tabular-nums dark:text-white"
            >
              {index + 1}
            </span>
            <h3 className="text-xl font-semibold text-brand-900 dark:text-white">{step.title}</h3>
            <p className="mt-2 text-fg-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
