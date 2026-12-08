import { Section } from "~/components/ui/Section";
import { INSTITUTIONS } from "~/config/site";
import { useI18n } from "~/i18n";

/** Institutions represented in the steering committee; shows logos when provided, names otherwise. */
export function InstitutionsSection() {
  const { t } = useI18n();
  const { institutions } = t.pages.home;

  return (
    <Section heading={institutions.heading} intro={institutions.intro}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {INSTITUTIONS.map((institution) => {
          const content = institution.logo ? (
            <img
              src={`${import.meta.env.BASE_URL}${institution.logo.replace(/^\//, "")}`}
              alt={institution.name}
              loading="lazy"
              className="max-h-12 w-auto object-contain"
            />
          ) : (
            <span className="flex flex-col gap-1">
              <span className="text-sm font-medium text-fg">{institution.name}</span>
              <span className="text-xs text-fg-muted">{institution.country}</span>
            </span>
          );

          return (
            <li
              key={institution.name}
              className="flex min-h-24 items-center rounded-xl border border-border bg-surface-raised p-4"
            >
              {institution.href ? (
                <a href={institution.href} rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
