import { Section } from "~/components/ui/Section";
import { STUDY, type StudyPhaseStatus } from "~/config/study";
import { useI18n } from "~/i18n";
import { cn } from "~/lib/cn";

const MARKER: Record<StudyPhaseStatus, string> = {
  done: "border-accent-500 bg-accent-500 text-white",
  current:
    "border-brand-800 bg-surface text-brand-800 ring-4 ring-accent-200 dark:border-accent-300 dark:text-accent-200 dark:ring-accent-900",
  upcoming: "border-border bg-surface text-fg-muted",
};

const BADGE: Record<StudyPhaseStatus, string> = {
  done: "bg-accent-50 text-accent-800 dark:bg-accent-900/40 dark:text-accent-200",
  current: "bg-brand-800 text-white dark:bg-accent-400 dark:text-brand-950",
  upcoming: "bg-surface-muted text-fg-muted",
};

/** Vertical timeline of the study phases with their current status. */
export function StudyPhases() {
  const { t } = useI18n();
  const copy = t.pages.studyProgress.phases;
  const lastIndex = STUDY.phases.length - 1;

  return (
    <Section heading={copy.heading} intro={copy.intro}>
      <ol className="max-w-3xl">
        {STUDY.phases.map((phase, index) => {
          const item = copy.items[phase.id];
          return (
            <li key={phase.id} className="reveal relative flex gap-5 pb-10 last:pb-0">
              {index < lastIndex && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-11 bottom-1 left-[1.3rem] w-0.5 rounded-full",
                    phase.status === "done" ? "bg-accent-400" : "bg-border",
                  )}
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  "relative grid size-11 shrink-0 place-items-center rounded-full border-2 font-serif text-lg font-semibold",
                  MARKER[phase.status],
                )}
              >
                {phase.status === "done" ? "✓" : index + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-semibold text-brand-900 dark:text-white">
                  {item.title}
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-sans text-xs font-semibold tracking-wide uppercase",
                      BADGE[phase.status],
                    )}
                  >
                    {copy.status[phase.status]}
                  </span>
                </h3>
                <p className="mt-1.5 text-fg-muted">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
